
package com.finsight.server.service;

import com.finsight.server.entity.Transaction;
import com.finsight.server.entity.User;
import com.finsight.server.repository.TransactionRepository;
import com.finsight.server.repository.UserRepository;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    public TransactionService(
            TransactionRepository transactionRepository,
            UserRepository userRepository
    ) {
        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
    }

    public List<Transaction> getAllTransactions(Long userId) {
        return transactionRepository.findByUserId(userId);
    }

    public Transaction getById(Long id, Long userId) {
        return getOwnedTransaction(id, userId);
    }

    public Transaction createTransaction(Transaction transaction, Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        transaction.setUser(user);

        return transactionRepository.save(transaction);
    }

    public Transaction updateTransaction(
            Long id,
            Transaction request,
            Long userId
    ) {

        Transaction existingTransaction = getOwnedTransaction(id, userId);

        existingTransaction.setDescription(request.getDescription());
        existingTransaction.setAmount(request.getAmount());
        existingTransaction.setType(request.getType());
        existingTransaction.setCategory(request.getCategory());
        existingTransaction.setTransactionDate(request.getTransactionDate());

        return transactionRepository.save(existingTransaction);
    }

    public void deleteTransaction(Long id, Long userId) {

        Transaction existingTransaction = getOwnedTransaction(id, userId);

        transactionRepository.delete(existingTransaction);
    }

    private Transaction getOwnedTransaction(Long id, Long userId) {

        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));

        if (transaction.getUser() == null ||
                !transaction.getUser().getId().equals(userId)) {
            throw new AccessDeniedException("You cannot access this transaction");
        }

        return transaction;
    }
}