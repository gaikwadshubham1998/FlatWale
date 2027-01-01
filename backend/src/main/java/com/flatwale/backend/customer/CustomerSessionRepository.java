package com.flatwale.backend.customer;

import java.time.Instant;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerSessionRepository extends JpaRepository<CustomerSession, Long> {

    Optional<CustomerSession> findByTokenHashAndRevokedFalseAndExpiresAtAfter(String tokenHash, Instant now);

    void deleteByCustomerId(Long customerId);
}
