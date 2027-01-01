package com.flatwale.backend.customer;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

    Optional<Customer> findByEmailIgnoreCase(String email);

    Optional<Customer> findByMobile(String mobile);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByMobile(String mobile);

    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);

    boolean existsByMobileAndIdNot(String mobile, Long id);

    @Query("""
        SELECT c FROM Customer c
        WHERE (:status IS NULL OR :status = '' OR UPPER(c.status) = UPPER(:status))
          AND (
            :q IS NULL OR :q = '' OR
            LOWER(c.name) LIKE LOWER(CONCAT('%', :q, '%')) OR
            LOWER(c.email) LIKE LOWER(CONCAT('%', :q, '%')) OR
            LOWER(c.mobile) LIKE LOWER(CONCAT('%', :q, '%'))
          )
        """)
    Page<Customer> searchCustomers(@Param("q") String q, @Param("status") String status, Pageable pageable);
}
