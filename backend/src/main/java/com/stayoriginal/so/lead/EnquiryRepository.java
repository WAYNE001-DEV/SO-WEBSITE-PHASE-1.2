package com.stayoriginal.so.lead;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnquiryRepository extends JpaRepository<Enquiry, UUID> {
    List<Enquiry> findByUserIdOrderByCreatedAtDesc(UUID userId);

    List<Enquiry> findAllByOrderByCreatedAtDesc();
}
