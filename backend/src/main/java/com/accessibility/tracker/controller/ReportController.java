package com.accessibility.tracker.controller;

import com.accessibility.tracker.dto.ReportDtos.*;
import com.accessibility.tracker.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/v1/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardReportResponse> getDashboard() {
        return ResponseEntity.ok(reportService.getDashboardReport());
    }

    @GetMapping("/issues")
    public ResponseEntity<IssuesSummaryResponse> getIssuesReport() {
        return ResponseEntity.ok(reportService.getIssuesReport());
    }

    @GetMapping("/severity")
    public ResponseEntity<SeverityReportResponse> getSeverityReport() {
        return ResponseEntity.ok(reportService.getSeverityReport());
    }

    @GetMapping("/websites")
    public ResponseEntity<WebsiteReportResponse> getWebsiteReport(
            @RequestParam(required = false) Long projectId) {
        return ResponseEntity.ok(reportService.getWebsiteReport(projectId));
    }

    @GetMapping("/audits")
    public ResponseEntity<AuditReportResponse> getAuditReport(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        return ResponseEntity.ok(reportService.getAuditReport(startDate, endDate));
    }

    @GetMapping("/accessibility-score")
    public ResponseEntity<AccessibilityScoreResponse> getAccessibilityScore(
            @RequestParam(required = false) Long websiteId,
            @RequestParam(required = false) Long sessionId) {
        return ResponseEntity.ok(reportService.getAccessibilityScore(websiteId, sessionId));
    }
}
