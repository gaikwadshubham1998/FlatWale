package com.flatwale.backend.customer;

import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/customer/auth")
@CrossOrigin(originPatterns = "*")
public class CustomerAuthController {

    private final CustomerService customerService;

    public CustomerAuthController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody CustomerAuthRequest request) {
        if (request == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Registration details are required.");
        }
        CustomerService.AuthSessionResult result = customerService.register(
            request.name(),
            request.mobile(),
            request.email()
        );
        return buildAuthResponse(result, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody CustomerAuthRequest request) {
        if (request == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Login details are required.");
        }
        CustomerService.AuthSessionResult result = customerService.login(
            request.name(),
            request.mobile(),
            request.email()
        );
        return buildAuthResponse(result, HttpStatus.OK);
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, Object>> logout(HttpServletRequest request) {
        String token = CustomerTokenFilter.extractToken(request);
        customerService.logout(token);
        ResponseCookie clearCookie = ResponseCookie.from(CustomerTokenFilter.SESSION_COOKIE_NAME, "")
            .httpOnly(true)
            .path("/")
            .maxAge(0)
            .sameSite("Lax")
            .build();
        return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, clearCookie.toString())
            .body(Map.of("status", "logged_out"));
    }

    // Future-ready Email OTP verification endpoints (placeholder architecture)
    @PostMapping("/request-otp")
    public Map<String, Object> requestOtp(@RequestBody Map<String, String> payload) {
        String email = payload == null ? "" : customerService.normalizeEmail(payload.get("email"));
        if (email.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email is required.");
        }
        return Map.of(
            "status", "otp_ready",
            "otpEnabled", false,
            "message", "Email OTP verification is prepared for a future update. Use direct login for now."
        );
    }

    private ResponseEntity<Map<String, Object>> buildAuthResponse(CustomerService.AuthSessionResult result, HttpStatus status) {
        ResponseCookie cookie = ResponseCookie.from(CustomerTokenFilter.SESSION_COOKIE_NAME, result.rawToken())
            .httpOnly(true)
            .path("/")
            .maxAge(Duration.ofDays(30))
            .sameSite("Lax")
            .build();

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", "authenticated");
        body.put("token", result.rawToken());
        body.put("customer", customerService.toCustomerSummary(result.customer()));

        return ResponseEntity.status(status)
            .header(HttpHeaders.SET_COOKIE, cookie.toString())
            .body(body);
    }

    public record CustomerAuthRequest(String name, String mobile, String email) {}
}
