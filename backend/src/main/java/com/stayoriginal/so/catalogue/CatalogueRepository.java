package com.stayoriginal.so.catalogue;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CatalogueRepository extends JpaRepository<CatalogueService, UUID> {
    List<CatalogueService> findByVentureIdAndStatusOrderByName(UUID ventureId, String status);

    List<CatalogueService> findByStatusOrderByName(String status);
}
