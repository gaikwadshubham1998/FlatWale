package com.flatwale.backend.customer;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.flatwale.backend.inquiry.Inquiry;

@RestController
@RequestMapping("/api/customer")
@CrossOrigin(originPatterns = "*")
public class CustomerPortalController {

    private final CustomerService customerService;

    public CustomerPortalController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @GetMapping("/me")
    public Map<String, Object> me(Authentication authentication) {
        Long customerId = requireCustomerId(authentication);
        Customer customer = customerService.getById(customerId);
        Map<String, Object> res = new LinkedHashMap<>();
        res.put("customer", customerService.toCustomerSummary(customer));
        res.put("wishlistIds", customerService.getWishlist(customerId).stream()
            .map(w -> w.getProperty().getId())
            .toList());
        return res;
    }

    @GetMapping("/wishlist")
    public List<Map<String, Object>> getWishlist(Authentication authentication) {
        Long customerId = requireCustomerId(authentication);
        return customerService.getWishlist(customerId).stream()
            .map(item -> {
                Map<String, Object> row = new LinkedHashMap<>();
                row.put("wishlistId", item.getId());
                row.put("addedAt", item.getCreatedAt());
                row.put("property", item.getProperty());
                return row;
            })
            .toList();
    }

    @PostMapping("/wishlist/{propertyId}")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> addToWishlist(@PathVariable Long propertyId, Authentication authentication) {
        Long customerId = requireCustomerId(authentication);
        WishlistItem item = customerService.addToWishlist(customerId, propertyId);
        Map<String, Object> res = new LinkedHashMap<>();
        res.put("status", "added");
        res.put("propertyId", item.getProperty().getId());
        res.put("addedAt", item.getCreatedAt());
        return res;
    }

    @DeleteMapping("/wishlist/{propertyId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeFromWishlist(@PathVariable Long propertyId, Authentication authentication) {
        Long customerId = requireCustomerId(authentication);
        customerService.removeFromWishlist(customerId, propertyId);
    }

    @GetMapping("/suggestions")
    public List<Map<String, Object>> getSuggestions(Authentication authentication) {
        Long customerId = requireCustomerId(authentication);
        return customerService.getSuggestions(customerId).stream()
            .map(s -> {
                Map<String, Object> row = new LinkedHashMap<>();
                row.put("id", s.getId());
                row.put("suggestedByAdmin", s.getSuggestedByAdmin());
                row.put("note", s.getNote());
                row.put("createdAt", s.getCreatedAt());
                row.put("property", s.getProperty());
                return row;
            })
            .toList();
    }

    @GetMapping("/inquiries")
    public List<Inquiry> getMyInquiries(Authentication authentication) {
        Long customerId = requireCustomerId(authentication);
        return customerService.getCustomerInquiries(customerId);
    }

    private Long requireCustomerId(Authentication authentication) {
        if (authentication == null || !(authentication.getPrincipal() instanceof Long id)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Customer login required.");
        }
        return id;
    }
}
