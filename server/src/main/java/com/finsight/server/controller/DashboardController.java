package com.finsight.server.controller;

import com.finsight.server.dto.DashboardResponse;
import com.finsight.server.dto.TransactionResponse;
import com.finsight.server.security.UserAuthorization;
import com.finsight.server.service.DashboardService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;
    private final UserAuthorization userAuthorization;

    public DashboardController(DashboardService dashboardService, UserAuthorization userAuthorization) {
        this.dashboardService = dashboardService;
        this.userAuthorization = userAuthorization;
    }

    @GetMapping("/{userId}")
    public DashboardResponse getDashboard(@PathVariable Long userId, @AuthenticationPrincipal Long authenticatedUserId) {
        userAuthorization.verifyUserAccess(userId, authenticatedUserId);
        return dashboardService.getDashboard(userId);
    }

    @GetMapping("/{userId}/recent")
    public List<TransactionResponse> getRecentTransactions(@PathVariable Long userId, @AuthenticationPrincipal Long authenticatedUserId) {
        userAuthorization.verifyUserAccess(userId, authenticatedUserId);
        return dashboardService.getRecentTransactions(userId);
    }
}
