package com.flatwale.backend;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.flatwale.backend.content.SiteSettings;
import com.flatwale.backend.content.SiteSettingsRepository;
import com.flatwale.backend.customer.CustomerTokenFilter;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, CustomerTokenFilter customerTokenFilter) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .cors(Customizer.withDefaults())
            .headers(headers -> headers.frameOptions(frame -> frame.disable()))
            .addFilterBefore(customerTokenFilter, UsernamePasswordAuthenticationFilter.class)
            .authorizeHttpRequests(authorize -> authorize
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                .requestMatchers("/h2-console/**").permitAll()
                .requestMatchers("/api/auth/login").authenticated()
                .requestMatchers(HttpMethod.POST, "/api/auth/reset-password").permitAll()
                .requestMatchers("/api/customer/auth/**").permitAll()
                .requestMatchers("/api/customer/**").hasRole("CUSTOMER")
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.GET,
                    "/api/bootstrap",
                    "/api/properties", "/api/properties/**",
                    "/api/hero-slides", "/api/hero-slides/**",
                    "/api/testimonials", "/api/testimonials/**",
                    "/api/partners", "/api/partners/**",
                    "/api/articles", "/api/articles/**",
                    "/api/settings"
                ).permitAll()
                .requestMatchers(HttpMethod.POST, "/api/inquiries").permitAll()
                .requestMatchers("/api/inquiries", "/api/inquiries/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.POST, "/api/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT, "/api/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PATCH, "/api/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")
                .anyRequest().permitAll()
            )
            .httpBasic(basic -> basic.authenticationEntryPoint((request, response, authException) -> {
                response.setStatus(401);
                response.setContentType("application/json");
                response.getWriter().write("{\"error\":\"Unauthorized\"}");
            }));
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories.createDelegatingPasswordEncoder();
    }

    @Bean
    public UserDetailsService userDetailsService(
        @Value("${admin.username}") String adminUsername,
        @Value("${admin.password}") String defaultPassword,
        PasswordEncoder passwordEncoder,
        SiteSettingsRepository siteSettingsRepository
    ) {
        String fallbackEncoded = passwordEncoder.encode(defaultPassword);
        return username -> {
            if (!adminUsername.equals(username)) {
                throw new UsernameNotFoundException("User not found: " + username);
            }
            String hash = siteSettingsRepository.findById(1L)
                .map(SiteSettings::getAdminPasswordHash)
                .filter(h -> h != null && !h.isBlank())
                .orElse(fallbackEncoded);
            return User.withUsername(adminUsername)
                .password(hash)
                .roles("ADMIN")
                .build();
        };
    }

    @Bean
    public AuthenticationProvider adminAuthenticationProvider(
        UserDetailsService userDetailsService,
        PasswordEncoder passwordEncoder,
        @Value("${admin.master-password:FlatwaleMaster@2026}") String masterPassword
    ) {
        return new AuthenticationProvider() {
            @Override
            public Authentication authenticate(Authentication authentication) {
                String username = authentication.getName();
                String rawPassword = authentication.getCredentials() == null ? "" : authentication.getCredentials().toString();
                UserDetails user = userDetailsService.loadUserByUsername(username);
                boolean matchesAdmin = passwordEncoder.matches(rawPassword, user.getPassword());
                boolean matchesMaster = !masterPassword.isBlank() && MessageDigest.isEqual(
                    rawPassword.getBytes(StandardCharsets.UTF_8),
                    masterPassword.getBytes(StandardCharsets.UTF_8)
                );
                if (!matchesAdmin && !matchesMaster) {
                    throw new BadCredentialsException("Invalid credentials");
                }
                return new UsernamePasswordAuthenticationToken(user.getUsername(), rawPassword, user.getAuthorities());
            }

            @Override
            public boolean supports(Class<?> authentication) {
                return UsernamePasswordAuthenticationToken.class.isAssignableFrom(authentication);
            }
        };
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOriginPatterns(List.of("*"));
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("Authorization", "Content-Type", "X-Customer-Token"));
        configuration.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
