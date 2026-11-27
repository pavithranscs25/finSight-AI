package com.finsight.server.controller;

import com.finsight.server.entity.Budget;
import com.finsight.server.service.BudgetService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService){
        this.budgetService = budgetService;
    }

    @GetMapping
    public List<Budget> getAllBudgets(){
        return budgetService.getAllBudgets();
    }

    @GetMapping("/{id}")
    public Budget getById(@PathVariable Long id){
        return budgetService.getById(id);
    }

    @PostMapping
    public Budget createBudget(@RequestBody Budget request){
        return budgetService.createBudget(request);
    }

    @PutMapping("/{id}")
    public Budget updateBudget(@PathVariable Long id, @RequestBody Budget request){
        return budgetService.updateBudget(id, request);
    }

    @DeleteMapping("/{id}")
    public String deleteBudget(@PathVariable Long id){
        budgetService.deleteBudget(id);
        return "Budget deleted successfully";
    }

}
