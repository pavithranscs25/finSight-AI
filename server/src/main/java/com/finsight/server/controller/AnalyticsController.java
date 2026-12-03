
package com.finsight.server.controller;

import com.finsight.server.dto.AnalyticsResponse;
import com.finsight.server.security.UserAuthorization;
import com.finsight.server.service.AnalyticsService;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;
    private final UserAuthorization userAuthorization;

    public AnalyticsController(
            AnalyticsService analyticsService,
            UserAuthorization userAuthorization
    ) {
        this.analyticsService = analyticsService;
        this.userAuthorization = userAuthorization;
    }

    @GetMapping("/{userId}/monthly")
    public AnalyticsResponse getMonthlyAnalytics(
            @PathVariable Long userId,
            @RequestParam int month,
            @RequestParam int year,
            @AuthenticationPrincipal Long authenticatedUserId
    ) {
        userAuthorization.verifyUserAccess(userId, authenticatedUserId);

        return analyticsService.getMonthlyAnalytics(userId, month, year);
    }

    @GetMapping("/{userId}/categories")
    public List<AnalyticsResponse> getCategoryAnalytics(
            @PathVariable Long userId,
            @AuthenticationPrincipal Long authenticatedUserId
    ) {
        userAuthorization.verifyUserAccess(userId, authenticatedUserId);

        return analyticsService.getCategoryAnalytics(userId);
    }

    @GetMapping("/{userId}/daily")
    public List<AnalyticsResponse> getDailyAnalytics(
            @PathVariable Long userId,
            @AuthenticationPrincipal Long authenticatedUserId
    ) {
        userAuthorization.verifyUserAccess(userId, authenticatedUserId);

        return analyticsService.getDailyAnalytics(userId);
    }

    @GetMapping("/{userId}/highest-expense")
    public AnalyticsResponse getHighestExpense(
            @PathVariable Long userId,
            @AuthenticationPrincipal Long authenticatedUserId
    ) {
        userAuthorization.verifyUserAccess(userId, authenticatedUserId);

        return analyticsService.getHighestExpense(userId);
    }
}
