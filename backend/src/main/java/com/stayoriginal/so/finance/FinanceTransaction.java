package com.stayoriginal.so.finance;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "transactions")
@Getter
@Setter
public class FinanceTransaction {
    @Id
    private UUID id;
    @Column(name = "user_id", nullable = false)
    private UUID userId;
    @Column(name = "budget_id", nullable = false)
    private UUID budgetId;
    @Column(name = "category_id")
    private UUID categoryId;
    @Column(nullable = false)
    private BigDecimal amount;
    /** INCOME or EXPENSE. */
    @Column(nullable = false)
    private String type;
    private String description;
    @Column(name = "occurred_at", nullable = false)
    private LocalDate occurredAt;
}
