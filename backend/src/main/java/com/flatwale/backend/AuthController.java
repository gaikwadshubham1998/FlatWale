package com.flatwale.backend;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.flatwale.backend.content.SiteSettings;
import com.flatwale.backend.content.SiteSettingsRepository;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserDetailsService userDetailsService;
    private final PasswordEncoder passwordEncoder;
    private final SiteSettingsRepository siteSettingsRepository;
    private final String adminUsername;
    private final String masterPassword;

    public AuthController(
        UserDetailsService userDetailsService,
        PasswordEncoder passwordEncoder,
        SiteSettingsRepository siteSettingsRepository,
        @Value("${admin.username:admin}") String adminUsername,
        @Value("${admin.master-password:FlatwaleMaster@2026}") String masterPassword
    ) {
        this.userDetailsService = userDetailsService;
        this.passwordEncoder = passwordEncoder;
        this.siteSettingsRepository = siteSettingsRepository;
        this.adminUsername = adminUsername;
        this.masterPassword = masterPassword;
    }

    @GetMapping("/login")
    public Map<String, String> login(Authentication authentication) {
        return Map.of(
            "status", "authenticated",
            "username", authentication.getName()
        );
    }

    @PostMapping("/change-password")
    public Map<String, String> changePassword(
        @RequestBody ChangePasswordRequest request,
        Authentication authentication
    ) {
        if (request == null || request.currentPassword() == null || request.currentPassword().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Current password is required.");
        }
        UserDetails user = userDetailsService.loadUserByUsername(authentication.getName());
        boolean matchesCurrent = passwordEncoder.matches(request.currentPassword(), user.getPassword());
        boolean matchesMaster = !masterPassword.isBlank() && MessageDigest.isEqual(
            request.currentPassword().getBytes(StandardCharsets.UTF_8),
            masterPassword.getBytes(StandardCharsets.UTF_8)
        );
        if (!matchesCurrent && !matchesMaster) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Current password is incorrect.");
        }
        validateAndSaveNewPassword(request.newPassword(), request.confirmPassword());
        return Map.of("status", "updated", "message", "Admin password updated successfully.");
    }

    @PostMapping("/reset-password")
    public Map<String, String> resetWithMasterPassword(@RequestBody ResetPasswordRequest request) {
        if (request == null || request.username() == null || !adminUsername.equals(request.username().trim())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Invalid administrator username.");
        }
        if (request.masterPassword() == null || !MessageDigest.isEqual(
            request.masterPassword().getBytes(StandardCharsets.UTF_8),
            masterPassword.getBytes(StandardCharsets.UTF_8)
        )) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Invalid master password.");
        }
        validateAndSaveNewPassword(request.newPassword(), request.confirmPassword());
        return Map.of("status", "reset", "message", "Password reset successfully. You can now sign in with your new password.");
    }

    private void validateAndSaveNewPassword(String newPassword, String confirmPassword) {
        if (newPassword == null || newPassword.length() < 6) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "New password must be at least 6 characters.");
        }
        if (confirmPassword != null && !newPassword.equals(confirmPassword)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "New password and confirmation do not match.");
        }
        SiteSettings settings = siteSettingsRepository.findById(1L).orElseGet(() -> {
            SiteSettings s = new SiteSettings();
            s.setId(1L);
            return s;
        });
        settings.setAdminPasswordHash(passwordEncoder.encode(newPassword));
        siteSettingsRepository.save(settings);
    }

    public record ChangePasswordRequest(String currentPassword, String newPassword, String confirmPassword) {}
    public record ResetPasswordRequest(String username, String masterPassword, String newPassword, String confirmPassword) {}
}
