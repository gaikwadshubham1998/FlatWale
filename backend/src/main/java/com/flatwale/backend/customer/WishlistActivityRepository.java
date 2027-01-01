package com.flatwale.backend.customer;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface WishlistActivityRepository extends JpaRepository<WishlistActivity, Long> {

    List<WishlistActivity> findByCustomerIdOrderByCreatedAtDesc(Long customerId);

    void deleteByCustomerId(Long customerId);
}
