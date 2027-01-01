package com.flatwale.backend.customer;

import java.io.IOException;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/admin/customers")
@CrossOrigin(originPatterns = "*")
public class AdminCustomerController {

    private final CustomerService customerService;
    private final ExcelExportService excelExportService;

    public AdminCustomerController(CustomerService customerService, ExcelExportService excelExportService) {
        this.customerService = customerService;
        this.excelExportService = excelExportService;
    }

    @GetMapping
    public Map<String, Object> listCustomers(
        @RequestParam(required = false) String q,
        @RequestParam(required = false, defaultValue = "ALL") String status,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "20") int size
    ) {
        Page<Customer> result = customerService.searchCustomers(q, status, page, size);
        List<Map<String, Object>> items = result.getContent().stream()
            .map(customerService::toCustomerSummary)
            .toList();

        Map<String, Object> res = new LinkedHashMap<>();
        res.put("items", items);
        res.put("page", result.getNumber());
        res.put("size", result.getSize());
        res.put("totalElements", result.getTotalElements());
        res.put("totalPages", result.getTotalPages());
        return res;
    }

    @GetMapping("/{id}")
    public Map<String, Object> getCustomerDetails(@PathVariable Long id) {
        Customer customer = customerService.getById(id);
        Map<String, Object> res = new LinkedHashMap<>();
        res.put("customer", customerService.toCustomerSummary(customer));
        res.put("wishlist", customerService.getWishlist(id).stream().map(w -> {
            Map<String, Object> row = new LinkedHashMap<>();
            row.put("wishlistId", w.getId());
            row.put("addedAt", w.getCreatedAt());
            row.put("property", w.getProperty());
            return row;
        }).toList());
        res.put("wishlistActivity", customerService.getWishlistActivity(id).stream().map(a -> {
            Map<String, Object> row = new LinkedHashMap<>();
            row.put("id", a.getId());
            row.put("propertyId", a.getPropertyId());
            row.put("propertyTitle", a.getPropertyTitle());
            row.put("action", a.getAction());
            row.put("createdAt", a.getCreatedAt());
            return row;
        }).toList());
        res.put("suggestions", customerService.getSuggestions(id).stream().map(s -> {
            Map<String, Object> row = new LinkedHashMap<>();
            row.put("id", s.getId());
            row.put("suggestedByAdmin", s.getSuggestedByAdmin());
            row.put("note", s.getNote());
            row.put("createdAt", s.getCreatedAt());
            row.put("property", s.getProperty());
            return row;
        }).toList());
        res.put("inquiries", customerService.getCustomerInquiries(id));
        return res;
    }

    @PutMapping("/{id}")
    public Map<String, Object> updateCustomer(@PathVariable Long id, @RequestBody UpdateCustomerRequest request) {
        if (request == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Customer details are required.");
        }
        Customer updated = customerService.updateCustomerByAdmin(
            id,
            request.name(),
            request.mobile(),
            request.email(),
            request.status(),
            request.notes()
        );
        return customerService.toCustomerSummary(updated);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCustomer(@PathVariable Long id) {
        customerService.deleteCustomerByAdmin(id);
    }

    @PostMapping("/{id}/suggestions")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> suggestProperty(
        @PathVariable Long id,
        @RequestBody SuggestPropertyRequest request,
        Authentication authentication
    ) {
        if (request == null || request.propertyId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Property ID is required.");
        }
        String adminUser = authentication == null ? "admin" : authentication.getName();
        PropertySuggestion suggestion = customerService.suggestPropertyToCustomer(
            id,
            request.propertyId(),
            adminUser,
            request.note()
        );
        Map<String, Object> res = new LinkedHashMap<>();
        res.put("id", suggestion.getId());
        res.put("suggestedByAdmin", suggestion.getSuggestedByAdmin());
        res.put("note", suggestion.getNote());
        res.put("createdAt", suggestion.getCreatedAt());
        res.put("property", suggestion.getProperty());
        return res;
    }

    @DeleteMapping("/{id}/suggestions/{propertyId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeSuggestion(@PathVariable Long id, @PathVariable Long propertyId) {
        customerService.removeSuggestion(id, propertyId);
    }

    @GetMapping("/export")
    public ResponseEntity<byte[]> exportCustomersExcel() throws IOException {
        byte[] bytes = excelExportService.exportCustomersWorkbook();
        String dateStr = LocalDate.now(ZoneId.of("Asia/Kolkata")).toString();
        String filename = "flatwale-customers-backup-" + dateStr + ".xlsx";

        return ResponseEntity.ok()
            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
            .contentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
            .body(bytes);
    }

    public record UpdateCustomerRequest(String name, String mobile, String email, String status, String notes) {}
    public record SuggestPropertyRequest(Long propertyId, String note) {}
}
