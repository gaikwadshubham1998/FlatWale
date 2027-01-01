package com.flatwale.backend.customer;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface WishlistItemRepository extends JpaRepository<WishlistItem, Long> {

    List<WishlistItem> findByCustomerIdOrderByCreatedAtDesc(Long customerId);

    Optional<WishlistItem> findByCustomerIdAndPropertyId(Long customerId, Long propertyId);

    boolean existsByCustomerIdAndPropertyId(Long customerId, Long propertyId);

    long countByCustomerId(Long customerId);

    void deleteByCustomerIdAndPropertyId(Long customerId, Long propertyId);

    void deleteByCustomerId(Long customerId);

    void deleteByPropertyId(Long propertyId);
}
