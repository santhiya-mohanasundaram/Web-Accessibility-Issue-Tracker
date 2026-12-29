package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.ReportDtos.*;
import java.time.LocalDate;

public interface ReportService {
    DashboardReportResponse getDashboardReport();
    IssuesSummaryResponse getIssuesReport();
    SeverityReportResponse getSeverityReport();
    WebsiteReportResponse getWebsiteReport(Long projectId);
    AuditReportResponse getAuditReport(LocalDate startDate, LocalDate endDate);
    AccessibilityScoreResponse getAccessibilityScore(Long websiteId, Long sessionId);
}
