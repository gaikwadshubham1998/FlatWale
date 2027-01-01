package com.flatwale.backend.customer;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.Instant;
import java.util.HexFormat;
import java.util.List;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class CustomerTokenFilter extends OncePerRequestFilter {

    public static final String SESSION_COOKIE_NAME = "fw_customer_session";

    private final CustomerSessionRepository sessionRepository;

    public CustomerTokenFilter(CustomerSessionRepository sessionRepository) {
        this.sessionRepository = sessionRepository;
    }

    @Override
    protected void doFilterInternal(
        HttpServletRequest request,
        HttpServletResponse response,
        FilterChain filterChain
    ) throws ServletException, IOException {
        if (SecurityContextHolder.getContext().getAuthentication() == null) {
            String rawToken = extractToken(request);
            if (rawToken != null && !rawToken.isBlank()) {
                String tokenHash = sha256Hex(rawToken.trim());
                sessionRepository.findByTokenHashAndRevokedFalseAndExpiresAtAfter(tokenHash, Instant.now())
                    .ifPresent(session -> {
                        Customer customer = session.getCustomer();
                        if (customer != null && !"DELETED".equalsIgnoreCase(customer.getStatus())) {
                            UsernamePasswordAuthenticationToken auth = new UsernamePasswordAuthenticationToken(
                                customer.getId(),
                                null,
                                List.of(new SimpleGrantedAuthority("ROLE_CUSTOMER"))
                            );
                            SecurityContextHolder.getContext().setAuthentication(auth);
                        }
                    });
            }
        }
        filterChain.doFilter(request, response);
    }

    public static String extractToken(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7).trim();
        }
        String customHeader = request.getHeader("X-Customer-Token");
        if (customHeader != null && !customHeader.isBlank()) {
            return customHeader.trim();
        }
        Cookie[] cookies = request.getCookies();
        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if (SESSION_COOKIE_NAME.equals(cookie.getName()) && cookie.getValue() != null && !cookie.getValue().isBlank()) {
                    return cookie.getValue().trim();
                }
            }
        }
        return null;
    }

    public static String sha256Hex(String input) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(input.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(hash);
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 not available", ex);
        }
    }
}
