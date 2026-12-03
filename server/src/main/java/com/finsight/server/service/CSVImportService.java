
package com.finsight.server.service;

import com.finsight.server.entity.Transaction;
import com.finsight.server.entity.Category;
import com.finsight.server.entity.User;
import com.finsight.server.entity.enums.TransactionType;

import com.finsight.server.repository.TransactionRepository;
import com.finsight.server.repository.UserRepository;
import com.finsight.server.repository.CategoryRepository;

import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStreamReader;
import java.io.BufferedReader;
import java.io.IOException;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
public class CSVImportService {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;

    public CSVImportService(
            TransactionRepository transactionRepository,
            UserRepository userRepository,
            CategoryRepository categoryRepository) {

        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
    }

    public Map<String, Object> importCSV(
            Long userId,
            MultipartFile file) {

        Map<String, Object> response = new HashMap<>();

        int successCount = 0;
        int failedCount = 0;

        List<String> errors = new ArrayList<>();

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        try (
                BufferedReader reader = new BufferedReader(
                        new InputStreamReader(file.getInputStream()));

                CSVParser csvParser = CSVFormat.DEFAULT.builder()
                        .setHeader()
                        .setSkipHeaderRecord(true)
                        .setTrim(true)
                        .get()
                        .parse(reader)
        ) {

            for (CSVRecord record : csvParser) {

                try {

                    String description =
                            record.get("Description");

                    String amountValue =
                            record.get("Amount");

                    String typeValue =
                            record.get("Type");

                    String dateValue =
                            record.get("Date");

                    String categoryName =
                            record.get("Category");

                    BigDecimal amount =
                            new BigDecimal(amountValue);

                    if (amount.compareTo(BigDecimal.ZERO) <= 0) {
                        throw new IllegalArgumentException(
                                "Amount must be greater than zero");
                    }

                    TransactionType type =
                            TransactionType.valueOf(
                                    typeValue.trim().toUpperCase());

                    LocalDate transactionDate =
                            parseDate(dateValue);

                    Transaction transaction = new Transaction();

                    transaction.setDescription(description);
                    transaction.setAmount(amount);
                    transaction.setType(type);
                    transaction.setTransactionDate(transactionDate);
                    transaction.setUser(user);

                    Category category = categoryRepository
                            .findAll()
                            .stream()
                            .filter(c -> c.getName() != null &&
                                    c.getName().equalsIgnoreCase(categoryName))
                            .filter(c -> c.getType() == type)
                            .filter(c -> c.getUser() == null ||
                                    c.getUser().getId().equals(userId))
                            .findFirst()
                            .orElse(null);

                    transaction.setCategory(category);

                    transactionRepository.save(transaction);

                    successCount++;

                } catch (Exception e) {

                    failedCount++;

                    errors.add(
                            "Row " + (record.getRecordNumber() + 1)
                                    + ": " + e.getMessage()
                    );
                }
            }

        } catch (IOException e) {

            throw new RuntimeException(
                    "Unable to read CSV file: " + e.getMessage());
        }

        response.put("totalRows", successCount + failedCount);
        response.put("successfulImports", successCount);
        response.put("failedImports", failedCount);
        response.put("errors", errors);

        return response;
    }

    private LocalDate parseDate(String dateValue) {

        List<DateTimeFormatter> formats = List.of(
                DateTimeFormatter.ISO_LOCAL_DATE,
                DateTimeFormatter.ofPattern("dd-MM-yyyy"),
                DateTimeFormatter.ofPattern("dd/MM/yyyy"),
                DateTimeFormatter.ofPattern("MM/dd/yyyy")
        );

        for (DateTimeFormatter format : formats) {

            try {
                return LocalDate.parse(dateValue, format);
            } catch (Exception ignored) {
            }
        }

        throw new IllegalArgumentException(
                "Invalid date format: " + dateValue);
    }
}
