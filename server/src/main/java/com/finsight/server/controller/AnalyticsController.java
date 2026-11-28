package com.finsight.server.controller;

import com.finsight.server.dto.AnalyticsResponse;
import com.finsight.server.service.AnalyticsService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService){
        this.analyticsService = analyticsService;
    }

    @GetMapping("/{userId}/monthly")
    public AnalyticsResponse getMonthlyAnalytics(@PathVariable Long userId, @RequestParam int month, @RequestParam int year) {

        return analyticsService.getMonthlyAnalytics(userId, month, year);
    }

    @GetMapping("/{userId}/categories")
    public List<AnalyticsResponse> getCategoryAnalytics(@PathVariable Long userId) {

        return analyticsService.getCategoryAnalytics(userId);
    }

    @GetMapping("/{userId}/daily")
    public List<AnalyticsResponse> getDailyAnalytics(@PathVariable Long userId) {

        return analyticsService.getDailyAnalytics(userId);
    }

    @GetMapping("/{userId}/highest-expense")
    public AnalyticsResponse getHighestExpense(@PathVariable Long userId) {

        return analyticsService.getHighestExpense(userId);
    }

}
