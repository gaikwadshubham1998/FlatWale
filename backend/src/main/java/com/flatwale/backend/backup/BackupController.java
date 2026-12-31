package com.flatwale.backend.backup;

import java.nio.file.Path;
import java.util.List;
import java.util.Map;

import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/database")
@CrossOrigin(originPatterns = "*")
public class BackupController {

    private final BackupService backupService;

    public BackupController(BackupService backupService) {
        this.backupService = backupService;
    }

    @GetMapping("/backups")
    public List<BackupRecord> listBackups() {
        return backupService.listBackups();
    }

    @PostMapping("/backups")
    @ResponseStatus(HttpStatus.CREATED)
    public BackupRecord createBackup(Authentication auth) {
        String user = auth == null ? "admin" : auth.getName();
        return backupService.createFullBackup(user);
    }

    @GetMapping("/backups/{id}/download")
    public ResponseEntity<Resource> downloadBackup(@PathVariable Long id) {
        Path file = backupService.resolveBackupFile(id);
        Resource resource = new FileSystemResource(file);
        return ResponseEntity.ok()
            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + file.getFileName() + "\"")
            .contentType(MediaType.parseMediaType("application/sql"))
            .body(resource);
    }

    @PostMapping("/clear")
    public Map<String, Object> clearDatabase(@RequestBody ClearDatabaseRequest request, Authentication auth) {
        String user = auth == null ? "admin" : auth.getName();
        return backupService.clearDatabase(user, request.password(), request.confirmation());
    }

    public record ClearDatabaseRequest(String password, String confirmation) {}
}
