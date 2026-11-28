package com.finsight.server.controller;

import com.finsight.server.service.CSVImportService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/import")
@CrossOrigin(origins = "*")
public class CSVImportController {

    private final CSVImportService csvImportService;

    public CSVImportController(CSVImportService csvImportService) {
        this.csvImportService = csvImportService;
    }

    @PostMapping("/{userId}")
    public ResponseEntity<?> importCSV(@PathVariable Long userId, @RequestParam("file") MultipartFile file) {

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("Please upload a CSV file");
        }

        return ResponseEntity.ok(
                csvImportService.importCSV(userId, file)
        );
    }
}