package com.flatwale.backend.inquiry;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {

    List<Inquiry> findByCustomerIdOrderByCreatedAtDesc(Long customerId);

    @Modifying
    @Query("UPDATE Inquiry i SET i.customerId = null WHERE i.customerId = :customerId")
    void clearCustomerId(@Param("customerId") Long customerId);
}
