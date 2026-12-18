package com.stayoriginal.so.venture;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "ventures")
@Getter
@Setter
public class Venture {
    @Id
    private UUID id;
    @Column(nullable = false, unique = true)
    private String slug;
    @Column(nullable = false)
    private String name;
    private String tagline;
    @Column(columnDefinition = "TEXT")
    private String description;
    @Column(nullable = false)
    private String status;
    @Column(name = "display_order", nullable = false)
    private int displayOrder;
    @Column(name = "created_at", nullable = false)
    private Instant createdAt;
}
