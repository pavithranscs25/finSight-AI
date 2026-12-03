
package com.finsight.server.service;

import com.finsight.server.entity.Budget;
import com.finsight.server.repository.BudgetRepository;
import com.finsight.server.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final UserRepository userRepository;

    public BudgetService(
            BudgetRepository budgetRepository,
            UserRepository userRepository
    ) {
        this.budgetRepository = budgetRepository;
        this.userRepository = userRepository;
    }

    public List<Budget> getAllBudgets(Long userId) {
        return budgetRepository.findByUserId(userId);
    }

    public Budget getById(Long id) {
        return budgetRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Budget not found"));
    }

    public Budget createBudget(Budget budget, Long userId) {

        var user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        budget.setUser(user);

        return budgetRepository.save(budget);
    }

    public Budget updateBudget(Long id, Budget request) {

        Budget existingBudget = getById(id);

        existingBudget.setAmount(request.getAmount());
        existingBudget.setCategory(request.getCategory());
        existingBudget.setMonth(request.getMonth());
        existingBudget.setYear(request.getYear());

        return budgetRepository.save(existingBudget);
    }

    public void deleteBudget(Long id) {
        Budget existingBudget = getById(id);
        budgetRepository.delete(existingBudget);
    }
}
