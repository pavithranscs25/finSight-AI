
package com.finsight.server.controller;

import com.finsight.server.service.AIInsightService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai-insights")
@CrossOrigin(origins = "*")
public class AIInsightController {

    private final AIInsightService aiInsightService;

    public AIInsightController(AIInsightService aiInsightService) {
        this.aiInsightService = aiInsightService;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<?> getInsights(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                aiInsightService.generateInsights(userId)
        );
    }
}
