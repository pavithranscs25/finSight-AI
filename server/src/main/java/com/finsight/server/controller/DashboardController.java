package com.finsight.server.controller;

import com.finsight.server.dto.DashboardResponse;
import com.finsight.server.dto.TransactionResponse;
import com.finsight.server.service.DashboardService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/{userId}")
    public DashboardResponse getDashboard(@PathVariable Long userId) {
        return dashboardService.getDashboard(userId);
    }

    @GetMapping("/{userId}/recent")
    public List<TransactionResponse> getRecentTransactions(@PathVariable Long userId) {
        return dashboardService.getRecentTransactions(userId);
    }
}
