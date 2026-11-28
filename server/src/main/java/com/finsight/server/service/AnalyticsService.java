package com.finsight.server.service;

import com.finsight.server.dto.AnalyticsResponse;
import com.finsight.server.entity.Transaction;
import com.finsight.server.entity.enums.TransactionType;
import com.finsight.server.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private final TransactionRepository transactionRepository;

    public AnalyticsService(TransactionRepository transactionRepository){
        this.transactionRepository = transactionRepository;
    }

    public AnalyticsResponse getMonthlyAnalytics(Long userId, int month, int year) {

        List<Transaction> transactions = transactionRepository.findAll()
                .stream()
                .filter(t -> t.getUser() != null
                        && t.getUser().getId().equals(userId))
                .filter(t -> t.getTransactionDate().getMonthValue() == month
                        && t.getTransactionDate().getYear() == year)
                .toList();

        BigDecimal totalIncome = transactions.stream()
                .filter(t -> t.getType() == TransactionType.INCOME)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalExpenses = transactions.stream()
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        AnalyticsResponse response = new AnalyticsResponse();
        response.setMonth(LocalDate.of(year, month, 1).getMonth().name());
        response.setYear(year);
        response.setTotalIncome(totalIncome);
        response.setTotalExpenses(totalExpenses);
        response.setBalance(totalIncome.subtract(totalExpenses));

        return response;
    }

    // Category-wise Analytics
    public List<AnalyticsResponse> getCategoryAnalytics(Long userId) {

        List<Transaction> expenses = transactionRepository.findAll()
                .stream()
                .filter(t -> t.getUser() != null
                        && t.getUser().getId().equals(userId))
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .toList();

        BigDecimal totalExpenses = expenses.stream()
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, BigDecimal> categoryTotals = expenses.stream()
                .collect(Collectors.groupingBy(
                        t -> t.getCategory() != null
                                ? t.getCategory().getName()
                                : "Uncategorized",
                        Collectors.reducing(
                                BigDecimal.ZERO,
                                Transaction::getAmount,
                                BigDecimal::add
                        )
                ));

        return categoryTotals.entrySet().stream()
                .map(entry -> {
                    AnalyticsResponse response = new AnalyticsResponse();

                    response.setCategoryName(entry.getKey());
                    response.setTotalAmount(entry.getValue());

                    double percentage = totalExpenses.compareTo(BigDecimal.ZERO) == 0
                            ? 0.0
                            : entry.getValue()
                            .multiply(BigDecimal.valueOf(100))
                            .divide(totalExpenses, 2, java.math.RoundingMode.HALF_UP)
                            .doubleValue();

                    response.setPercentage(percentage);

                    return response;
                })
                .toList();
    }

    // Daily Analytics
    public List<AnalyticsResponse> getDailyAnalytics(Long userId) {

        List<Transaction> expenses = transactionRepository.findAll()
                .stream()
                .filter(t -> t.getUser() != null
                        && t.getUser().getId().equals(userId))
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .toList();

        Map<LocalDate, BigDecimal> dailyTotals = expenses.stream()
                .collect(Collectors.groupingBy(
                        Transaction::getTransactionDate,
                        Collectors.reducing(
                                BigDecimal.ZERO,
                                Transaction::getAmount,
                                BigDecimal::add
                        )
                ));

        return dailyTotals.entrySet().stream()
                .sorted(Map.Entry.comparingByKey())
                .map(entry -> {
                    AnalyticsResponse response = new AnalyticsResponse();
                    response.setDate(entry.getKey());
                    response.setTotalExpenses(entry.getValue());
                    return response;
                })
                .toList();
    }

    // Highest Expense
    public AnalyticsResponse getHighestExpense(Long userId) {

        Transaction highest = transactionRepository.findAll()
                .stream()
                .filter(t -> t.getUser() != null
                        && t.getUser().getId().equals(userId))
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .max(Comparator.comparing(Transaction::getAmount))
                .orElse(null);

        AnalyticsResponse response = new AnalyticsResponse();

        if (highest == null) {
            response.setHighestExpense(BigDecimal.ZERO);
            response.setHighestExpenseCategory("No expenses found");
            return response;
        }

        response.setHighestExpense(highest.getAmount());
        response.setHighestExpenseCategory(
                highest.getCategory() != null
                        ? highest.getCategory().getName()
                        : "Uncategorized"
        );

        return response;
    }
}
