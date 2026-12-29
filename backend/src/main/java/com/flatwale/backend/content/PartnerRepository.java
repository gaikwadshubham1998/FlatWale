package com.flatwale.backend.content;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PartnerRepository extends JpaRepository<Partner, Long> {
    List<Partner> findByCategoryIgnoreCaseOrderByIdAsc(String category);
}
