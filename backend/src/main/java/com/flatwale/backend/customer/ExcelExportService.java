package com.flatwale.backend.customer;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.flatwale.backend.property.Property;

@Service
public class ExcelExportService {

    private static final DateTimeFormatter DATE_FMT = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")
        .withZone(ZoneId.of("Asia/Kolkata"));

    private final CustomerRepository customerRepository;
    private final WishlistItemRepository wishlistRepository;

    public ExcelExportService(
        CustomerRepository customerRepository,
        WishlistItemRepository wishlistRepository
    ) {
        this.customerRepository = customerRepository;
        this.wishlistRepository = wishlistRepository;
    }

    public byte[] exportCustomersWorkbook() throws IOException {
        List<Customer> customers = customerRepository.findAll(Sort.by(Sort.Direction.ASC, "id"));
        List<WishlistItem> allWishlists = wishlistRepository.findAll(Sort.by(Sort.Direction.ASC, "id"));

        Map<Long, List<WishlistItem>> byCustomer = allWishlists.stream()
            .collect(Collectors.groupingBy(w -> w.getCustomer().getId()));

        List<List<String>> customerRows = new ArrayList<>();
        customerRows.add(List.of(
            "Customer ID", "Name", "Mobile", "Email",
            "Registration Date (IST)", "Status", "Shortlisted Count",
            "Shortlisted Property IDs", "Shortlisted Property Names"
        ));

        for (Customer c : customers) {
            List<WishlistItem> items = byCustomer.getOrDefault(c.getId(), List.of());
            String propIds = items.stream()
                .map(w -> String.valueOf(w.getProperty().getId()))
                .collect(Collectors.joining(", "));
            String propNames = items.stream()
                .map(w -> w.getProperty().getTitle())
                .collect(Collectors.joining("; "));

            customerRows.add(List.of(
                String.valueOf(c.getId()),
                safe(c.getName()),
                safe(c.getMobile()),
                safe(c.getEmail()),
                c.getCreatedAt() != null ? DATE_FMT.format(c.getCreatedAt()) : "",
                safe(c.getStatus()),
                String.valueOf(items.size()),
                propIds,
                propNames
            ));
        }

        List<List<String>> wishlistRows = new ArrayList<>();
        wishlistRows.add(List.of(
            "Customer ID", "Customer Name", "Mobile", "Email",
            "Property ID", "Property Name", "Location", "Price", "BHK", "Added Date (IST)"
        ));

        for (WishlistItem item : allWishlists) {
            Customer c = item.getCustomer();
            Property p = item.getProperty();
            wishlistRows.add(List.of(
                String.valueOf(c.getId()),
                safe(c.getName()),
                safe(c.getMobile()),
                safe(c.getEmail()),
                String.valueOf(p.getId()),
                safe(p.getTitle()),
                safe(p.getLocation()),
                safe(p.getPrice()),
                safe(p.getBhk()),
                item.getCreatedAt() != null ? DATE_FMT.format(item.getCreatedAt()) : ""
            ));
        }

        return buildXlsx(List.of(
            new SheetData("Customers", customerRows),
            new SheetData("Customer_Wishlists", wishlistRows)
        ));
    }

    private byte[] buildXlsx(List<SheetData> sheets) throws IOException {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        try (ZipOutputStream zos = new ZipOutputStream(baos)) {
            writeEntry(zos, "[Content_Types].xml", contentTypesXml(sheets.size()));
            writeEntry(zos, "_rels/.rels", rootRelsXml());
            writeEntry(zos, "xl/workbook.xml", workbookXml(sheets));
            writeEntry(zos, "xl/_rels/workbook.xml.rels", workbookRelsXml(sheets.size()));
            writeEntry(zos, "xl/styles.xml", stylesXml());
            for (int i = 0; i < sheets.size(); i++) {
                writeEntry(zos, "xl/worksheets/sheet" + (i + 1) + ".xml", sheetXml(sheets.get(i).rows()));
            }
        }
        return baos.toByteArray();
    }

    private void writeEntry(ZipOutputStream zos, String name, String content) throws IOException {
        zos.putNextEntry(new ZipEntry(name));
        zos.write(content.getBytes(StandardCharsets.UTF_8));
        zos.closeEntry();
    }

    private String contentTypesXml(int sheetCount) {
        StringBuilder sb = new StringBuilder();
        sb.append("<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>");
        sb.append("<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\">");
        sb.append("<Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/>");
        sb.append("<Default Extension=\"xml\" ContentType=\"application/xml\"/>");
        sb.append("<Override PartName=\"/xl/workbook.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml\"/>");
        sb.append("<Override PartName=\"/xl/styles.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml\"/>");
        for (int i = 1; i <= sheetCount; i++) {
            sb.append("<Override PartName=\"/xl/worksheets/sheet").append(i)
              .append(".xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/>");
        }
        sb.append("</Types>");
        return sb.toString();
    }

    private String rootRelsXml() {
        return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
            + "<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">"
            + "<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\" Target=\"xl/workbook.xml\"/>"
            + "</Relationships>";
    }

    private String workbookXml(List<SheetData> sheets) {
        StringBuilder sb = new StringBuilder();
        sb.append("<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>");
        sb.append("<workbook xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\">");
        sb.append("<sheets>");
        for (int i = 0; i < sheets.size(); i++) {
            sb.append("<sheet name=\"").append(escapeXml(sheets.get(i).name()))
              .append("\" sheetId=\"").append(i + 1)
              .append("\" r:id=\"rId").append(i + 1).append("\"/>");
        }
        sb.append("</sheets></workbook>");
        return sb.toString();
    }

    private String workbookRelsXml(int sheetCount) {
        StringBuilder sb = new StringBuilder();
        sb.append("<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>");
        sb.append("<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">");
        for (int i = 1; i <= sheetCount; i++) {
            sb.append("<Relationship Id=\"rId").append(i)
              .append("\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"worksheets/sheet")
              .append(i).append(".xml\"/>");
        }
        sb.append("<Relationship Id=\"rId").append(sheetCount + 1)
          .append("\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles\" Target=\"styles.xml\"/>");
        sb.append("</Relationships>");
        return sb.toString();
    }

    private String stylesXml() {
        return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
            + "<styleSheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\">"
            + "<fonts count=\"2\"><font><sz val=\"11\"/><name val=\"Calibri\"/></font><font><b/><sz val=\"11\"/><name val=\"Calibri\"/></font></fonts>"
            + "<fills count=\"2\"><fill><patternFill patternType=\"none\"/></fill><fill><patternFill patternType=\"gray125\"/></fill></fills>"
            + "<borders count=\"1\"><border><left/><right/><top/><bottom/><diagonal/></border></borders>"
            + "<cellStyleXfs count=\"1\"><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\"/></cellStyleXfs>"
            + "<cellXfs count=\"2\"><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\" xfId=\"0\"/><xf numFmtId=\"0\" fontId=\"1\" fillId=\"0\" borderId=\"0\" xfId=\"0\" applyFont=\"1\"/></cellXfs>"
            + "</styleSheet>";
    }

    private String sheetXml(List<List<String>> rows) {
        StringBuilder sb = new StringBuilder();
        sb.append("<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>");
        sb.append("<worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetData>");
        for (int r = 0; r < rows.size(); r++) {
            int rowNum = r + 1;
            sb.append("<row r=\"").append(rowNum).append("\">");
            List<String> cols = rows.get(r);
            for (int c = 0; c < cols.size(); c++) {
                String ref = colLetters(c) + rowNum;
                String styleAttr = (r == 0) ? " s=\"1\"" : "";
                sb.append("<c r=\"").append(ref).append("\" t=\"inlineStr\"").append(styleAttr).append(">");
                sb.append("<is><t>").append(escapeXml(cols.get(c))).append("</t></is></c>");
            }
            sb.append("</row>");
        }
        sb.append("</sheetData></worksheet>");
        return sb.toString();
    }

    private String colLetters(int index) {
        StringBuilder sb = new StringBuilder();
        int n = index;
        while (n >= 0) {
            sb.insert(0, (char) ('A' + (n % 26)));
            n = (n / 26) - 1;
        }
        return sb.toString();
    }

    private String safe(String val) {
        return val == null ? "" : val;
    }

    private String escapeXml(String s) {
        if (s == null) return "";
        StringBuilder out = new StringBuilder(s.length());
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            switch (ch) {
                case '&' -> out.append("&amp;");
                case '<' -> out.append("&lt;");
                case '>' -> out.append("&gt;");
                case '"' -> out.append("&quot;");
                case '\'' -> out.append("&apos;");
                default -> {
                    if (ch >= 0x20 || ch == '\t' || ch == '\n' || ch == '\r') {
                        out.append(ch);
                    }
                }
            }
        }
        return out.toString();
    }

    private record SheetData(String name, List<List<String>> rows) {}
}
