package com.stayoriginal.so.finance;

import com.stayoriginal.so.common.ApiException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/**
 * SO Easy: manual budgeting. Every query is scoped to the authenticated user id,
 * and any referenced budget/category is checked for ownership before use.
 */
@RestController
@RequestMapping("/api/v1")
public class FinanceController {

    public record BudgetRequest(@NotBlank String name, @NotNull LocalDate periodStart,
                                @NotNull LocalDate periodEnd) {}

    public record CategoryRequest(@NotBlank String name, @NotNull @DecimalMin("0.00") BigDecimal plannedAmount) {}

    public record TransactionRequest(@NotNull UUID budgetId, UUID categoryId,
                                     @NotNull @DecimalMin("0.01") BigDecimal amount,
                                     @NotNull @Pattern(regexp = "INCOME|EXPENSE") String type,
                                     String description, @NotNull LocalDate occurredAt) {}

    public record GoalRequest(@NotBlank String name, @NotNull @DecimalMin("0.01") BigDecimal targetAmount,
                              @DecimalMin("0.00") BigDecimal currentAmount, LocalDate targetDate) {}

    public record CategorySummary(UUID id, String name, BigDecimal planned, BigDecimal spent) {}

    public record Summary(BigDecimal income, BigDecimal expenses, BigDecimal net,
                          List<CategorySummary> categories, List<SavingsGoal> goals) {}

    private final BudgetRepository budgets;
    private final BudgetCategoryRepository categories;
    private final TransactionRepository transactions;
    private final SavingsGoalRepository goals;

    public FinanceController(BudgetRepository budgets, BudgetCategoryRepository categories,
                             TransactionRepository transactions, SavingsGoalRepository goals) {
        this.budgets = budgets;
        this.categories = categories;
        this.transactions = transactions;
        this.goals = goals;
    }

    private static UUID uid(Authentication auth) {
        return (UUID) auth.getPrincipal();
    }

    @PostMapping("/budgets")
    @ResponseStatus(HttpStatus.CREATED)
    public Budget createBudget(@Valid @RequestBody BudgetRequest req, Authentication auth) {
        if (req.periodEnd().isBefore(req.periodStart())) {
            throw ApiException.badRequest("periodEnd must not be before periodStart");
        }
        Budget b = new Budget();
        b.setId(UUID.randomUUID());
        b.setUserId(uid(auth));
        b.setName(req.name().trim());
        b.setPeriodStart(req.periodStart());
        b.setPeriodEnd(req.periodEnd());
        return budgets.save(b);
    }

    @GetMapping("/budgets")
    public List<Budget> listBudgets(Authentication auth) {
        return budgets.findByUserIdOrderByPeriodStartDesc(uid(auth));
    }

    @PostMapping("/budgets/{id}/categories")
    @ResponseStatus(HttpStatus.CREATED)
    public BudgetCategory addCategory(@PathVariable UUID id, @Valid @RequestBody CategoryRequest req,
                                      Authentication auth) {
        ownedBudget(id, auth);
        BudgetCategory c = new BudgetCategory();
        c.setId(UUID.randomUUID());
        c.setBudgetId(id);
        c.setName(req.name().trim());
        c.setPlannedAmount(req.plannedAmount());
        return categories.save(c);
    }

    @GetMapping("/budgets/{id}/categories")
    public List<BudgetCategory> listCategories(@PathVariable UUID id, Authentication auth) {
        ownedBudget(id, auth);
        return categories.findByBudgetId(id);
    }

    @PostMapping("/transactions")
    @ResponseStatus(HttpStatus.CREATED)
    public FinanceTransaction addTransaction(@Valid @RequestBody TransactionRequest req, Authentication auth) {
        ownedBudget(req.budgetId(), auth);
        if (req.categoryId() != null) {
            BudgetCategory c = categories.findById(req.categoryId())
                    .orElseThrow(() -> ApiException.badRequest("Unknown category"));
            if (!c.getBudgetId().equals(req.budgetId())) {
                throw ApiException.badRequest("Category does not belong to this budget");
            }
        }
        FinanceTransaction t = new FinanceTransaction();
        t.setId(UUID.randomUUID());
        t.setUserId(uid(auth));
        t.setBudgetId(req.budgetId());
        t.setCategoryId(req.categoryId());
        t.setAmount(req.amount());
        t.setType(req.type());
        t.setDescription(req.description());
        t.setOccurredAt(req.occurredAt());
        return transactions.save(t);
    }

    @GetMapping("/transactions")
    public List<FinanceTransaction> listTransactions(Authentication auth) {
        return transactions.findByUserIdOrderByOccurredAtDesc(uid(auth));
    }

    @PostMapping("/savings-goals")
    @ResponseStatus(HttpStatus.CREATED)
    public SavingsGoal addGoal(@Valid @RequestBody GoalRequest req, Authentication auth) {
        SavingsGoal g = new SavingsGoal();
        g.setId(UUID.randomUUID());
        g.setUserId(uid(auth));
        g.setName(req.name().trim());
        g.setTargetAmount(req.targetAmount());
        g.setCurrentAmount(req.currentAmount() == null ? BigDecimal.ZERO : req.currentAmount());
        g.setTargetDate(req.targetDate());
        return goals.save(g);
    }

    @GetMapping("/savings-goals")
    public List<SavingsGoal> listGoals(Authentication auth) {
        return goals.findByUserId(uid(auth));
    }

    @GetMapping("/finance/summary")
    public Summary summary(@RequestParam(required = false) UUID budgetId, Authentication auth) {
        UUID userId = uid(auth);
        List<FinanceTransaction> txs;
        List<BudgetCategory> cats = List.of();
        if (budgetId != null) {
            ownedBudget(budgetId, auth);
            txs = transactions.findByUserIdAndBudgetId(userId, budgetId);
            cats = categories.findByBudgetId(budgetId);
        } else {
            txs = transactions.findByUserIdOrderByOccurredAtDesc(userId);
        }
        BigDecimal income = BigDecimal.ZERO;
        BigDecimal expenses = BigDecimal.ZERO;
        Map<UUID, BigDecimal> spentByCat = new HashMap<>();
        for (FinanceTransaction t : txs) {
            if ("INCOME".equals(t.getType())) {
                income = income.add(t.getAmount());
            } else {
                expenses = expenses.add(t.getAmount());
                if (t.getCategoryId() != null) {
                    spentByCat.merge(t.getCategoryId(), t.getAmount(), BigDecimal::add);
                }
            }
        }
        List<CategorySummary> catSummaries = cats.stream()
                .map(c -> new CategorySummary(c.getId(), c.getName(), c.getPlannedAmount(),
                        spentByCat.getOrDefault(c.getId(), BigDecimal.ZERO)))
                .toList();
        return new Summary(income, expenses, income.subtract(expenses), catSummaries, goals.findByUserId(userId));
    }

    private Budget ownedBudget(UUID id, Authentication auth) {
        // 404 (not 403) so another user's budget ids cannot be probed.
        return budgets.findByIdAndUserId(id, uid(auth)).orElseThrow(() -> ApiException.notFound("Budget"));
    }
}
