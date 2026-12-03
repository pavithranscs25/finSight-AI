
package com.finsight.server.controller;

import com.finsight.server.entity.Transaction;
import com.finsight.server.service.TransactionService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @GetMapping
    public List<Transaction> getAllTransactions(
            @AuthenticationPrincipal Long authenticatedUserId) {
        return transactionService.getAllTransactions(authenticatedUserId);
    }

    @GetMapping("/{id}")
    public Transaction getById(
            @PathVariable Long id,
            @AuthenticationPrincipal Long authenticatedUserId) {
        return transactionService.getById(id, authenticatedUserId);
    }

    @PostMapping
    public Transaction createTransaction(
            @RequestBody Transaction transaction,
            @AuthenticationPrincipal Long authenticatedUserId) {
        return transactionService.createTransaction(transaction, authenticatedUserId);
    }

    @PutMapping("/{id}")
    public Transaction updateTransaction(
            @PathVariable Long id,
            @RequestBody Transaction request,
            @AuthenticationPrincipal Long authenticatedUserId) {
        return transactionService.updateTransaction(id, request, authenticatedUserId);
    }

    @DeleteMapping("/{id}")
    public void deleteTransaction(
            @PathVariable Long id,
            @AuthenticationPrincipal Long authenticatedUserId) {
        transactionService.deleteTransaction(id, authenticatedUserId);
    }
}
