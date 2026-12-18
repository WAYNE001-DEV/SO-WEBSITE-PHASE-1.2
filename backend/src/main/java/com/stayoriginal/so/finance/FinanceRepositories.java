package com.stayoriginal.so.finance;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

interface BudgetRepository extends JpaRepository<Budget, UUID> {
    List<Budget> findByUserIdOrderByPeriodStartDesc(UUID userId);

    Optional<Budget> findByIdAndUserId(UUID id, UUID userId);
}

interface BudgetCategoryRepository extends JpaRepository<BudgetCategory, UUID> {
    List<BudgetCategory> findByBudgetId(UUID budgetId);
}

interface TransactionRepository extends JpaRepository<FinanceTransaction, UUID> {
    List<FinanceTransaction> findByUserIdOrderByOccurredAtDesc(UUID userId);

    List<FinanceTransaction> findByUserIdAndBudgetId(UUID userId, UUID budgetId);
}

interface SavingsGoalRepository extends JpaRepository<SavingsGoal, UUID> {
    List<SavingsGoal> findByUserId(UUID userId);
}
