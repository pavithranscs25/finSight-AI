package com.finsight.server.controller;

import com.finsight.server.service.CSVImportService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/import")
public class CSVImportController {

    private final CSVImportService csvImportService;

    public CSVImportController(CSVImportService csvImportService) {
        this.csvImportService = csvImportService;
    }

    @PostMapping
    public ResponseEntity<?> importCSV(
            @AuthenticationPrincipal Long authenticatedUserId,
            @RequestParam("file") MultipartFile file) {

        if (file.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body("Please upload a CSV file");
        }

        return ResponseEntity.ok(
                csvImportService.importCSV(authenticatedUserId, file)
        );
    }
}