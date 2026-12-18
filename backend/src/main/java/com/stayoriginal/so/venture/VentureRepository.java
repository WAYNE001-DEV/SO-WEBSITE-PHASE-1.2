package com.stayoriginal.so.venture;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VentureRepository extends JpaRepository<Venture, UUID> {
    List<Venture> findAllByOrderByDisplayOrderAsc();

    Optional<Venture> findBySlug(String slug);
}
