package com.flatwale.backend.customer;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Pattern;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.flatwale.backend.inquiry.Inquiry;
import com.flatwale.backend.inquiry.InquiryRepository;
import com.flatwale.backend.property.Property;
import com.flatwale.backend.property.PropertyNotFoundException;
import com.flatwale.backend.property.PropertyRepository;

@Service
public class CustomerService {

    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
    private static final Pattern MOBILE_CLEAN_PATTERN = Pattern.compile("[\\s\\-()]+");
    private static final SecureRandom SECURE_RANDOM = new SecureRandom();
    private static final long SESSION_DAYS = 30;

    private final CustomerRepository customerRepository;
    private final CustomerSessionRepository sessionRepository;
    private final WishlistItemRepository wishlistRepository;
    private final WishlistActivityRepository activityRepository;
    private final PropertySuggestionRepository suggestionRepository;
    private final PropertyRepository propertyRepository;
    private final InquiryRepository inquiryRepository;

    public CustomerService(
        CustomerRepository customerRepository,
        CustomerSessionRepository sessionRepository,
        WishlistItemRepository wishlistRepository,
        WishlistActivityRepository activityRepository,
        PropertySuggestionRepository suggestionRepository,
        PropertyRepository propertyRepository,
        InquiryRepository inquiryRepository
    ) {
        this.customerRepository = customerRepository;
        this.sessionRepository = sessionRepository;
        this.wishlistRepository = wishlistRepository;
        this.activityRepository = activityRepository;
        this.suggestionRepository = suggestionRepository;
        this.propertyRepository = propertyRepository;
        this.inquiryRepository = inquiryRepository;
    }

    public String normalizeEmail(String email) {
        if (email == null) return "";
        return email.trim().toLowerCase(Locale.ROOT);
    }

    public String normalizeMobile(String mobile) {
        if (mobile == null) return "";
        return MOBILE_CLEAN_PATTERN.matcher(mobile.trim()).replaceAll("");
    }

    public void validateCustomerFields(String name, String mobile, String email) {
        if (name == null || name.trim().length() < 2) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Full name must be at least 2 characters.");
        }
        String normMobile = normalizeMobile(mobile);
        String digitsOnly = normMobile.replaceAll("\\D", "");
        if (digitsOnly.length() < 10 || digitsOnly.length() > 15) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please enter a valid 10 to 15 digit mobile number.");
        }
        String normEmail = normalizeEmail(email);
        if (!EMAIL_PATTERN.matcher(normEmail).matches()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please enter a valid email address.");
        }
    }

    @Transactional
    public AuthSessionResult register(String name, String mobile, String email) {
        validateCustomerFields(name, mobile, email);
        String normMobile = normalizeMobile(mobile);
        String normEmail = normalizeEmail(email);

        if (customerRepository.existsByEmailIgnoreCase(normEmail)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email address already exists. Please log in.");
        }
        if (customerRepository.existsByMobile(normMobile)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this mobile number already exists. Please log in.");
        }

        Customer customer = new Customer();
        customer.setName(name.trim());
        customer.setMobile(normMobile);
        customer.setEmail(normEmail);
        customer.setEmailVerified(Boolean.FALSE);
        customer.setStatus("ACTIVE");
        customer = customerRepository.save(customer);

        String rawToken = createSessionToken(customer);
        return new AuthSessionResult(customer, rawToken);
    }

    @Transactional
    public AuthSessionResult login(String name, String mobile, String email) {
        String normMobile = normalizeMobile(mobile);
        String normEmail = normalizeEmail(email);
        if (normMobile.isEmpty() || normEmail.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mobile number and email address are required to log in.");
        }

        Customer customer = customerRepository.findByEmailIgnoreCase(normEmail)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "No customer account found with these credentials."));

        if (!customer.getMobile().equals(normMobile)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Mobile number does not match the registered email address.");
        }
        if (name != null && !name.trim().isEmpty() && !customer.getName().equalsIgnoreCase(name.trim())) {
            // Allow login if mobile & email match, or update? Keep existing name intact unless blank.
        }
        if ("BLOCKED".equalsIgnoreCase(customer.getStatus()) || "DELETED".equalsIgnoreCase(customer.getStatus())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "This customer account is currently inactive.");
        }

        String rawToken = createSessionToken(customer);
        return new AuthSessionResult(customer, rawToken);
    }

    @Transactional
    public void logout(String rawToken) {
        if (rawToken == null || rawToken.isBlank()) return;
        String hash = CustomerTokenFilter.sha256Hex(rawToken.trim());
        sessionRepository.findByTokenHashAndRevokedFalseAndExpiresAtAfter(hash, Instant.now())
            .ifPresent(session -> {
                session.setRevoked(Boolean.TRUE);
                sessionRepository.save(session);
            });
    }

    public Customer getById(Long id) {
        return customerRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Customer not found: " + id));
    }

    public List<WishlistItem> getWishlist(Long customerId) {
        return wishlistRepository.findByCustomerIdOrderByCreatedAtDesc(customerId);
    }

    @Transactional
    public WishlistItem addToWishlist(Long customerId, Long propertyId) {
        Customer customer = getById(customerId);
        Property property = propertyRepository.findById(propertyId)
            .orElseThrow(() -> new PropertyNotFoundException(propertyId));

        return wishlistRepository.findByCustomerIdAndPropertyId(customerId, propertyId)
            .orElseGet(() -> {
                WishlistItem item = new WishlistItem();
                item.setCustomer(customer);
                item.setProperty(property);
                WishlistItem saved = wishlistRepository.save(item);

                WishlistActivity activity = new WishlistActivity();
                activity.setCustomer(customer);
                activity.setPropertyId(property.getId());
                activity.setPropertyTitle(property.getTitle());
                activity.setAction("ADDED");
                activityRepository.save(activity);
                return saved;
            });
    }

    @Transactional
    public void removeFromWishlist(Long customerId, Long propertyId) {
        Customer customer = getById(customerId);
        wishlistRepository.findByCustomerIdAndPropertyId(customerId, propertyId).ifPresent(item -> {
            String title = item.getProperty() != null ? item.getProperty().getTitle() : ("Property #" + propertyId);
            wishlistRepository.delete(item);

            WishlistActivity activity = new WishlistActivity();
            activity.setCustomer(customer);
            activity.setPropertyId(propertyId);
            activity.setPropertyTitle(title);
            activity.setAction("REMOVED");
            activityRepository.save(activity);
        });
    }

    public List<PropertySuggestion> getSuggestions(Long customerId) {
        return suggestionRepository.findByCustomerIdOrderByCreatedAtDesc(customerId);
    }

    public List<Inquiry> getCustomerInquiries(Long customerId) {
        return inquiryRepository.findByCustomerIdOrderByCreatedAtDesc(customerId);
    }

    public List<WishlistActivity> getWishlistActivity(Long customerId) {
        return activityRepository.findByCustomerIdOrderByCreatedAtDesc(customerId);
    }

    public Page<Customer> searchCustomers(String q, String status, int page, int size) {
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);
        String query = (q == null || q.isBlank()) ? null : q.trim();
        String statusFilter = (status == null || status.isBlank() || "ALL".equalsIgnoreCase(status)) ? null : status.trim();
        return customerRepository.searchCustomers(
            query,
            statusFilter,
            PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.DESC, "createdAt", "id"))
        );
    }

    @Transactional
    public Customer updateCustomerByAdmin(Long id, String name, String mobile, String email, String status, String notes) {
        Customer customer = getById(id);
        validateCustomerFields(name, mobile, email);
        String normMobile = normalizeMobile(mobile);
        String normEmail = normalizeEmail(email);

        if (customerRepository.existsByEmailIgnoreCaseAndIdNot(normEmail, id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Another customer already uses this email address.");
        }
        if (customerRepository.existsByMobileAndIdNot(normMobile, id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Another customer already uses this mobile number.");
        }

        customer.setName(name.trim());
        customer.setMobile(normMobile);
        customer.setEmail(normEmail);
        if (status != null && !status.isBlank()) {
            customer.setStatus(status.trim().toUpperCase(Locale.ROOT));
        }
        customer.setNotes(notes == null ? null : notes.trim());
        return customerRepository.save(customer);
    }

    @Transactional
    public void deleteCustomerByAdmin(Long id) {
        Customer customer = getById(id);
        sessionRepository.deleteByCustomerId(customer.getId());
        wishlistRepository.deleteByCustomerId(customer.getId());
        activityRepository.deleteByCustomerId(customer.getId());
        suggestionRepository.deleteByCustomerId(customer.getId());
        inquiryRepository.clearCustomerId(customer.getId());
        customerRepository.delete(customer);
    }

    @Transactional
    public PropertySuggestion suggestPropertyToCustomer(Long customerId, Long propertyId, String adminUsername, String note) {
        Customer customer = getById(customerId);
        Property property = propertyRepository.findById(propertyId)
            .orElseThrow(() -> new PropertyNotFoundException(propertyId));

        PropertySuggestion suggestion = suggestionRepository.findByCustomerIdAndPropertyId(customerId, propertyId)
            .orElseGet(() -> {
                PropertySuggestion s = new PropertySuggestion();
                s.setCustomer(customer);
                s.setProperty(property);
                return s;
            });

        suggestion.setSuggestedByAdmin((adminUsername == null || adminUsername.isBlank()) ? "admin" : adminUsername.trim());
        suggestion.setNote(note == null ? null : note.trim());
        return suggestionRepository.save(suggestion);
    }

    @Transactional
    public void removeSuggestion(Long customerId, Long propertyId) {
        if (!customerRepository.existsById(customerId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Customer not found: " + customerId);
        }
        suggestionRepository.deleteByCustomerIdAndPropertyId(customerId, propertyId);
    }

    public Map<String, Object> toCustomerSummary(Customer c) {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("id", c.getId());
        map.put("name", c.getName());
        map.put("mobile", c.getMobile());
        map.put("email", c.getEmail());
        map.put("emailVerified", Boolean.TRUE.equals(c.getEmailVerified()));
        map.put("status", c.getStatus());
        map.put("notes", c.getNotes());
        map.put("createdAt", c.getCreatedAt());
        map.put("updatedAt", c.getUpdatedAt());
        map.put("wishlistCount", wishlistRepository.countByCustomerId(c.getId()));
        map.put("suggestionCount", suggestionRepository.countByCustomerId(c.getId()));
        return map;
    }

    private String createSessionToken(Customer customer) {
        byte[] bytes = new byte[32];
        SECURE_RANDOM.nextBytes(bytes);
        String rawToken = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);

        CustomerSession session = new CustomerSession();
        session.setCustomer(customer);
        session.setTokenHash(CustomerTokenFilter.sha256Hex(rawToken));
        session.setExpiresAt(Instant.now().plus(SESSION_DAYS, ChronoUnit.DAYS));
        session.setRevoked(Boolean.FALSE);
        sessionRepository.save(session);
        return rawToken;
    }

    public record AuthSessionResult(Customer customer, String rawToken) {}
}
