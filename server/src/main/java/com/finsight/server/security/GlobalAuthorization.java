package com.finsight.server.security;

import com.finsight.server.entity.Budget;
import com.finsight.server.entity.Transaction;
import com.finsight.server.repository.BudgetRepository;
import com.finsight.server.repository.TransactionRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service("globalAuthorization")
public class GlobalAuthorization {

    private final BudgetRepository budgetRepository;
    private final TransactionRepository transactionRepository;

    public GlobalAuthorization(
            BudgetRepository budgetRepository,
            TransactionRepository transactionRepository
    ) {
        this.budgetRepository = budgetRepository;
        this.transactionRepository = transactionRepository;
    }

    public boolean isBudgetOwner(Long budgetId, Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());

        return budgetRepository.findById(budgetId)
                .map(budget -> budget.getUser().getId().equals(userId))
                .orElse(false);
    }

    public boolean isTransactionOwner(Long transactionId, Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());

        return transactionRepository.findById(transactionId)
                .map(transaction -> transaction.getUser().getId().equals(userId))
                .orElse(false);
    }
}