package com.finsight.server.service;

import com.finsight.server.entity.Transaction;
import com.finsight.server.repository.TransactionRepository;
import com.finsight.server.repository.UserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.*;
import java.util.stream.Collectors;

import org.springframework.http.MediaType;

@Service
public class AIInsightService {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;
    private final RestClient restClient;

    public AIInsightService(
            TransactionRepository transactionRepository,
            UserRepository userRepository,
            RestClient.Builder restClientBuilder,
            @Value("${ml.service.base-url:http://localhost:8000}")
            String mlServiceUrl) {

        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;

        this.restClient = restClientBuilder
                .baseUrl(mlServiceUrl)
                .build();
    }

    public Object generateInsights(Long userId) {

        userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        List<Transaction> transactions =
                transactionRepository.findByUserId(userId);

        List<Map<String, Object>> transactionData =
                transactions.stream().map(transaction -> {

                    Map<String, Object> data = new HashMap<>();

                    data.put("description", transaction.getDescription());
                    data.put("amount", transaction.getAmount());
                    data.put("type", transaction.getType().name());
                    data.put("date", transaction.getTransactionDate());

                    data.put("category",
                            transaction.getCategory() != null
                                    ? transaction.getCategory().getName()
                                    : "Uncategorized");

                    return data;

                }).collect(Collectors.toList());

        Map<String, Object> requestBody = new HashMap<>();

        requestBody.put("userId", userId);
        requestBody.put("transactions", transactionData);

        System.out.println("ML REQUEST BODY: " + requestBody);
        System.out.println("ML REQUEST BODY CLASS: " + requestBody.getClass());
        System.out.println("ML TRANSACTIONS: " + transactionData.size());
        System.out.println("TRANSACTION COUNT: " + transactionData.size());
        System.out.println("REQUEST BODY BEFORE SEND: " + requestBody);
        System.out.println("TRANSACTION DATA SIZE: " + transactionData.size());

        return restClient.post()
                .uri("/api/insights/analyze")
                .contentType(MediaType.APPLICATION_JSON)
                .accept(MediaType.APPLICATION_JSON)
                .body(requestBody)
                .retrieve()
                .body(Object.class);
    }
}
