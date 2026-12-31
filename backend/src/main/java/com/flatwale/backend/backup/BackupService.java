package com.flatwale.backend.backup;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.sql.Statement;
import java.time.Instant;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

import javax.sql.DataSource;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.flatwale.backend.content.ContentCacheService;

@Service
public class BackupService {

    private static final DateTimeFormatter FILE_TS = DateTimeFormatter.ofPattern("yyyyMMdd-HHmmss").withZone(ZoneOffset.UTC);
    private static final Set<String> PROTECTED_TABLES = Set.of("site_settings", "backup_records");

    private final DataSource dataSource;
    private final BackupRecordRepository backupRecordRepository;
    private final ContentCacheService cacheService;
    private final UserDetailsService userDetailsService;
    private final PasswordEncoder passwordEncoder;
    private final Path backupDir;

    public BackupService(
        DataSource dataSource,
        BackupRecordRepository backupRecordRepository,
        ContentCacheService cacheService,
        UserDetailsService userDetailsService,
        PasswordEncoder passwordEncoder
    ) {
        this.dataSource = dataSource;
        this.backupRecordRepository = backupRecordRepository;
        this.cacheService = cacheService;
        this.userDetailsService = userDetailsService;
        this.passwordEncoder = passwordEncoder;
        this.backupDir = Paths.get(System.getProperty("java.io.tmpdir"), "flatwale-backups").toAbsolutePath().normalize();
    }

    public List<BackupRecord> listBackups() {
        return backupRecordRepository.findAllByOrderByCreatedAtDesc();
    }

    public BackupRecord createFullBackup(String username) {
        Instant now = Instant.now();
        String filename = "flatwale-backup-" + FILE_TS.format(now) + ".sql";
        BackupRecord record = new BackupRecord();
        record.setFilename(filename);
        record.setCreatedBy(username == null || username.isBlank() ? "admin" : username);
        record.setCreatedAt(now);

        try {
            Files.createDirectories(backupDir);
            Path target = backupDir.resolve(filename).normalize();
            if (!target.startsWith(backupDir)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid backup path");
            }

            StringBuilder sql = new StringBuilder();
            int tableCount = 0;
            long totalRows = 0;

            try (Connection conn = dataSource.getConnection()) {
                DatabaseMetaData meta = conn.getMetaData();
                String product = meta.getDatabaseProductName() == null ? "" : meta.getDatabaseProductName().toLowerCase(Locale.ROOT);
                boolean isMysql = product.contains("mysql") || product.contains("mariadb") || product.contains("tidb");
                List<String> tables = listUserTables(conn, meta);

                sql.append("-- FLATWALE Full Database Backup\n");
                sql.append("-- Generated (UTC): ").append(now).append("\n");
                sql.append("-- Database Engine: ").append(meta.getDatabaseProductName()).append("\n");
                sql.append("-- Tables: ").append(tables.size()).append("\n\n");
                if (isMysql) {
                    sql.append("SET FOREIGN_KEY_CHECKS=0;\n\n");
                }

                for (String table : tables) {
                    tableCount++;
                    sql.append("-- --------------------------------------------------------\n");
                    sql.append("-- Table structure for ").append(quoteId(table)).append("\n");
                    sql.append("-- --------------------------------------------------------\n");
                    sql.append(buildCreateTableSql(conn, meta, table, isMysql)).append("\n\n");
                    long rows = appendTableDataSql(conn, table, sql);
                    totalRows += rows;
                    sql.append("\n");
                }

                if (isMysql) {
                    sql.append("SET FOREIGN_KEY_CHECKS=1;\n");
                }
            }

            byte[] bytes = sql.toString().getBytes(StandardCharsets.UTF_8);
            Files.write(target, bytes);

            record.setStatus("SUCCESS");
            record.setSizeBytes(bytes.length);
            record.setTableCount(tableCount);
            record.setRecordCount(totalRows);
            return backupRecordRepository.save(record);
        } catch (Exception ex) {
            record.setStatus("FAILED");
            backupRecordRepository.save(record);
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Backup failed: " + ex.getMessage(), ex);
        }
    }

    public Path resolveBackupFile(Long id) {
        BackupRecord record = backupRecordRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Backup record not found"));
        Path file = backupDir.resolve(record.getFilename()).normalize();
        if (!file.startsWith(backupDir) || !Files.exists(file)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Backup file no longer exists on server. Please create a new backup.");
        }
        return file;
    }

    @Transactional
    public Map<String, Object> clearDatabase(String username, String password, String confirmation) {
        if (confirmation == null || !"CLEAR DATABASE".equals(confirmation.trim())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Confirmation text must be exactly CLEAR DATABASE.");
        }
        if (password == null || password.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Administrator password is required.");
        }

        UserDetails user = userDetailsService.loadUserByUsername(username);
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Invalid administrator password.");
        }

        int clearedTables = 0;
        long deletedRows = 0;

        try (Connection conn = dataSource.getConnection()) {
            DatabaseMetaData meta = conn.getMetaData();
            String product = meta.getDatabaseProductName() == null ? "" : meta.getDatabaseProductName().toLowerCase(Locale.ROOT);
            boolean isMysql = product.contains("mysql") || product.contains("mariadb") || product.contains("tidb");
            List<String> tables = listUserTables(conn, meta);

            try (Statement st = conn.createStatement()) {
                if (isMysql) {
                    st.execute("SET FOREIGN_KEY_CHECKS=0");
                } else {
                    st.execute("SET REFERENTIAL_INTEGRITY FALSE");
                }
                for (String table : tables) {
                    if (PROTECTED_TABLES.contains(table.toLowerCase(Locale.ROOT))) {
                        continue;
                    }
                    int count = st.executeUpdate("DELETE FROM " + quoteId(table));
                    clearedTables++;
                    deletedRows += Math.max(count, 0);
                }
                if (isMysql) {
                    st.execute("SET FOREIGN_KEY_CHECKS=1");
                } else {
                    st.execute("SET REFERENTIAL_INTEGRITY TRUE");
                }
            }
        } catch (SQLException ex) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to clear database: " + ex.getMessage(), ex);
        }

        cacheService.evict();
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("status", "CLEARED");
        result.put("clearedTables", clearedTables);
        result.put("deletedRows", deletedRows);
        return result;
    }

    private List<String> listUserTables(Connection conn, DatabaseMetaData meta) throws SQLException {
        List<String> tables = new ArrayList<>();
        String catalog = conn.getCatalog();
        String schema = conn.getSchema();
        try (ResultSet rs = meta.getTables(catalog, schema, "%", new String[]{"TABLE"})) {
            while (rs.next()) {
                String name = rs.getString("TABLE_NAME");
                if (name == null) continue;
                String lower = name.toLowerCase(Locale.ROOT);
                if (lower.startsWith("information_schema") || lower.startsWith("sys")) continue;
                tables.add(name);
            }
        }
        return tables;
    }

    private String buildCreateTableSql(Connection conn, DatabaseMetaData meta, String table, boolean isMysql) throws SQLException {
        if (isMysql) {
            try (Statement st = conn.createStatement();
                 ResultSet rs = st.executeQuery("SHOW CREATE TABLE " + quoteId(table))) {
                if (rs.next()) {
                    return rs.getString(2) + ";";
                }
            } catch (SQLException ignored) {
                // fall back to metadata DDL
            }
        }

        StringBuilder ddl = new StringBuilder();
        ddl.append("CREATE TABLE IF NOT EXISTS ").append(quoteId(table)).append(" (\n");
        List<String> defs = new ArrayList<>();
        List<String> pkCols = new ArrayList<>();
        try (ResultSet pks = meta.getPrimaryKeys(conn.getCatalog(), conn.getSchema(), table)) {
            while (pks.next()) {
                pkCols.add(pks.getString("COLUMN_NAME"));
            }
        }
        try (ResultSet cols = meta.getColumns(conn.getCatalog(), conn.getSchema(), table, "%")) {
            while (cols.next()) {
                String colName = cols.getString("COLUMN_NAME");
                String typeName = cols.getString("TYPE_NAME");
                int size = cols.getInt("COLUMN_SIZE");
                String nullable = "NO".equalsIgnoreCase(cols.getString("IS_NULLABLE")) ? " NOT NULL" : "";
                StringBuilder colDef = new StringBuilder("  ").append(quoteId(colName)).append(" ").append(typeName);
                if (typeName != null && (typeName.toUpperCase(Locale.ROOT).contains("CHAR") || typeName.toUpperCase(Locale.ROOT).contains("VAR")) && size > 0) {
                    colDef.append("(").append(size).append(")");
                }
                colDef.append(nullable);
                defs.add(colDef.toString());
            }
        }
        if (!pkCols.isEmpty()) {
            StringBuilder pk = new StringBuilder("  PRIMARY KEY (");
            for (int i = 0; i < pkCols.size(); i++) {
                if (i > 0) pk.append(", ");
                pk.append(quoteId(pkCols.get(i)));
            }
            pk.append(")");
            defs.add(pk.toString());
        }
        ddl.append(String.join(",\n", defs)).append("\n);");
        return ddl.toString();
    }

    private long appendTableDataSql(Connection conn, String table, StringBuilder sql) throws SQLException {
        long rows = 0;
        try (Statement st = conn.createStatement();
             ResultSet rs = st.executeQuery("SELECT * FROM " + quoteId(table))) {
            ResultSetMetaData rsm = rs.getMetaData();
            int colCount = rsm.getColumnCount();
            StringBuilder colList = new StringBuilder();
            for (int i = 1; i <= colCount; i++) {
                if (i > 1) colList.append(", ");
                colList.append(quoteId(rsm.getColumnName(i)));
            }
            while (rs.next()) {
                rows++;
                sql.append("INSERT INTO ").append(quoteId(table)).append(" (").append(colList).append(") VALUES (");
                for (int i = 1; i <= colCount; i++) {
                    if (i > 1) sql.append(", ");
                    sql.append(formatSqlValue(rs.getObject(i)));
                }
                sql.append(");\n");
            }
        }
        return rows;
    }

    private String quoteId(String identifier) {
        return "`" + identifier.replace("`", "``") + "`";
    }

    private String formatSqlValue(Object val) {
        if (val == null) return "NULL";
        if (val instanceof Number || val instanceof Boolean) return val.toString();
        String str = val.toString()
            .replace("\\", "\\\\")
            .replace("'", "''")
            .replace("\r", "\\r")
            .replace("\n", "\\n");
        return "'" + str + "'";
    }
}
