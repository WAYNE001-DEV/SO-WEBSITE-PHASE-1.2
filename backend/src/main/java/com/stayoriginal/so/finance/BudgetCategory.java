package com.stayoriginal.so.finance;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "budget_categories")
@Getter
@Setter
public class BudgetCategory {
    @Id
    private UUID id;
    @Column(name = "budget_id", nullable = false)
    private UUID budgetId;
    @Column(nullable = false)
    private String name;
    @Column(name = "planned_amount", nullable = false)
    private BigDecimal plannedAmount;
}
