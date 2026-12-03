package com.finsight.server.controller;

import com.finsight.server.entity.Budget;
import com.finsight.server.service.BudgetService;
import org.springframework.web.bind.annotation.*;

import org.springframework.security.access.prepost.PreAuthorize;

import org.springframework.security.core.annotation.AuthenticationPrincipal;

import java.util.List;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService){
        this.budgetService = budgetService;
    }

    @GetMapping
    public List<Budget> getAllBudgets(@AuthenticationPrincipal Long authenticatedUserId){
        return budgetService.getAllBudgets(authenticatedUserId);
    }

    @PreAuthorize("@globalAuthorization.isBudgetOwner(#id, authentication)")
    @GetMapping("/{id}")
    public Budget getById(@PathVariable Long id){
        return budgetService.getById(id);
    }

    @PostMapping
    public Budget createBudget(@RequestBody Budget request, @AuthenticationPrincipal Long authenticatedUserId){

        return budgetService.createBudget(request, authenticatedUserId);
    }

    @PreAuthorize("@globalAuthorization.isBudgetOwner(#id, authentication)")
    @PutMapping("/{id}")
    public Budget updateBudget(@PathVariable Long id, @RequestBody Budget request){
        return budgetService.updateBudget(id, request);
    }

    @PreAuthorize("@globalAuthorization.isBudgetOwner(#id, authentication)")
    @DeleteMapping("/{id}")
    public String deleteBudget(@PathVariable Long id){
        budgetService.deleteBudget(id);
        return "Budget deleted successfully";
    }
}