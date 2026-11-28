package com.finsight.server.service;

import com.finsight.server.dto.DashboardResponse;
import com.finsight.server.dto.TransactionResponse;
import com.finsight.server.entity.Transaction;
import com.finsight.server.entity.enums.TransactionType;
import com.finsight.server.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;

@Service
public class DashboardService {

    private final TransactionRepository transactionRepository;

    public DashboardService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public DashboardResponse getDashboard(Long userId) {

        List<Transaction> transactions = transactionRepository.findAll()
                .stream()
                .filter(t -> t.getUser() != null
                        && t.getUser().getId().equals(userId))
                .toList();

        BigDecimal totalIncome = transactions.stream()
                .filter(t -> t.getType() == TransactionType.INCOME)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalExpenses = transactions.stream()
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal balance = totalIncome.subtract(totalExpenses);

        List<Transaction> recentTransactions = transactions.stream()
                .sorted(Comparator.comparing(Transaction::getTransactionDate)
                        .reversed())
                .limit(5)
                .toList();

        DashboardResponse response = new DashboardResponse();

        response.setTotalIncome(totalIncome);
        response.setTotalExpenses(totalExpenses);
        response.setBalance(balance);
        List<TransactionResponse> recentTransactionResponses =
                recentTransactions.stream()
                        .map(transaction -> {
                            TransactionResponse dto = new TransactionResponse();

                            dto.setId(transaction.getId());
                            dto.setDescription(transaction.getDescription());
                            dto.setAmount(transaction.getAmount());
                            dto.setType(transaction.getType());
                            dto.setTransactionDate(transaction.getTransactionDate());

                            dto.setCategoryName(
                                    transaction.getCategory() != null
                                            ? transaction.getCategory().getName()
                                            : "Uncategorized"
                            );

                            return dto;
                        })
                        .toList();

        response.setRecentTransactions(recentTransactionResponses);

        return response;
    }

    public List<TransactionResponse> getRecentTransactions(Long userId) {

        return transactionRepository.findAll()
                .stream()
                .filter(t -> t.getUser() != null
                        && t.getUser().getId().equals(userId))
                .sorted(Comparator.comparing(Transaction::getTransactionDate)
                        .reversed())
                .limit(5)
                .map(transaction -> {
                    TransactionResponse dto = new TransactionResponse();

                    dto.setId(transaction.getId());
                    dto.setDescription(transaction.getDescription());
                    dto.setAmount(transaction.getAmount());
                    dto.setType(transaction.getType());
                    dto.setTransactionDate(transaction.getTransactionDate());

                    dto.setCategoryName(
                            transaction.getCategory() != null
                                    ? transaction.getCategory().getName()
                                    : "Uncategorized"
                    );

                    return dto;
                })
                .toList();
    }
}
