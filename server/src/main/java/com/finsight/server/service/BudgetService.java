package com.finsight.server.service;

import com.finsight.server.entity.Budget;
import com.finsight.server.repository.BudgetRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BudgetService {

    private final BudgetRepository budgetRepository;

    public BudgetService(BudgetRepository budgetRepository){
        this.budgetRepository = budgetRepository;
    }

    public List<Budget> getAllBudgets(){
        return budgetRepository.findAll();
    }

    public Budget getById(Long id){
        return budgetRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Budget not found"));
    }

    public Budget createBudget(Budget budget){
        return budgetRepository.save(budget);
    }

    public Budget updateBudget(Long id, Budget request){
        Budget existingbudget = budgetRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Budget not found"));

        existingbudget.setAmount(request.getAmount());
        existingbudget.setCategory(request.getCategory());
        existingbudget.setMonth(request.getMonth());
        existingbudget.setUser(request.getUser());
        existingbudget.setYear(request.getYear());

        return budgetRepository.save(existingbudget);
    }

    public void deleteBudget(Long id){
        Budget existingBudget = budgetRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Budget not found"));

        budgetRepository.delete(existingBudget);
    }

}
