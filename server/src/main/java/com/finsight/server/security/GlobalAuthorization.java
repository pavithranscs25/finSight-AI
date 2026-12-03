
package com.finsight.server.security;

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

    private Long getAuthenticatedUserId(Authentication authentication) {

        if (authentication == null ||
                !authentication.isAuthenticated()) {
            return null;
        }

        try {
            return Long.parseLong(authentication.getName());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public boolean isBudgetOwner(
            Long budgetId,
            Authentication authentication) {

        Long userId = getAuthenticatedUserId(authentication);

        if (userId == null) {
            return false;
        }

        return budgetRepository.findById(budgetId)
                .map(budget ->
                        budget.getUser() != null &&
                                budget.getUser().getId().equals(userId))
                .orElse(false);
    }

    public boolean isTransactionOwner(
            Long transactionId,
            Authentication authentication) {

        Long userId = getAuthenticatedUserId(authentication);

        if (userId == null) {
            return false;
        }

        return transactionRepository.findById(transactionId)
                .map(transaction ->
                        transaction.getUser() != null &&
                                transaction.getUser().getId().equals(userId))
                .orElse(false);
    }
}
