package com.accessibility.tracker.controller;

import com.accessibility.tracker.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/status")
public class StatusController {

    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, String>>> getStatus() {
        return ResponseEntity.ok(ApiResponse.ok(
                "Web Accessibility Issue Tracker API is running",
                Map.of("service", "web-accessibility-tracker-backend", "version", "1.0.0")
        ));
    }
}
