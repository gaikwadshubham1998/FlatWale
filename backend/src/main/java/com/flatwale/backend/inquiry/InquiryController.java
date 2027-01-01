package com.flatwale.backend.inquiry;

import java.util.List;
import java.util.Map;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/inquiries")
@CrossOrigin(originPatterns = "*")
public class InquiryController {

    private final InquiryRepository repository;

    public InquiryController(InquiryRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Inquiry> findAll() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, "createdAt", "id"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Inquiry create(@Valid @RequestBody Inquiry inquiry, Authentication authentication) {
        inquiry.setId(null);
        inquiry.setStatus("NEW");
        if (authentication != null && authentication.getAuthorities().stream()
            .anyMatch(a -> "ROLE_CUSTOMER".equals(a.getAuthority()))) {
            if (authentication.getPrincipal() instanceof Long customerId) {
                inquiry.setCustomerId(customerId);
            }
        }
        return repository.save(inquiry);
    }

    @PatchMapping("/{id}/status")
    public Inquiry updateStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        Inquiry inquiry = repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Inquiry not found: " + id));
        String status = payload.get("status");
        if (status == null || status.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Status is required");
        }
        inquiry.setStatus(status.trim().toUpperCase());
        return repository.save(inquiry);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Inquiry not found: " + id);
        }
        repository.deleteById(id);
    }
}
