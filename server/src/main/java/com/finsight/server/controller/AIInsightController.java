
package com.finsight.server.controller;

import com.finsight.server.service.AIInsightService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai-insights")
public class AIInsightController {

    private final AIInsightService aiInsightService;

    public AIInsightController(AIInsightService aiInsightService) {
        this.aiInsightService = aiInsightService;
    }

    @GetMapping
    public ResponseEntity<?> getInsights(
            @AuthenticationPrincipal Long authenticatedUserId) {

        return ResponseEntity.ok(
                aiInsightService.generateInsights(authenticatedUserId)
        );
    }
}
