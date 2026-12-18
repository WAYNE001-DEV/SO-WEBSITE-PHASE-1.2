package com.stayoriginal.so.catalogue;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;

/** A service (or product) offered by a venture. */
@Entity
@Table(name = "services")
@Getter
@Setter
public class CatalogueService {
    @Id
    private UUID id;
    @Column(name = "venture_id", nullable = false)
    private UUID ventureId;
    @Column(nullable = false)
    private String name;
    @Column(nullable = false)
    private String slug;
    @Column(columnDefinition = "TEXT")
    private String description;
    @Column(name = "price_display")
    private String priceDisplay;
    @Column(name = "quote_required", nullable = false)
    private boolean quoteRequired = true;
    @Column(nullable = false)
    private String status = "ACTIVE";
    @Column(name = "created_at", nullable = false)
    private Instant createdAt;
}
