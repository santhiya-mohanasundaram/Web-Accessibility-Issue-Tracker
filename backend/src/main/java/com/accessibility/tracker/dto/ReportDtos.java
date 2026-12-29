package com.accessibility.tracker.dto;

import lombok.*;
import java.util.List;
import java.util.Map;

public class ReportDtos {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class DashboardReportResponse {
        private long totalProjects;
        private long totalWebsites;
        private long totalAudits;
        private long totalIssues;
        private long criticalIssues;
        private long highPriorityIssues;
        private long resolvedIssues;
        private long pendingIssues;
        private String disclaimer;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class WebsiteIssueStat {
        private Long websiteId;
        private String websiteName;
        private long issueCount;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class MonthlyAuditStat {
        private String month;
        private long auditCount;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class AccessibilityScoreResponse {
        private Long websiteId;
        private long passedCount;
        private long failedCount;
        private long needsReviewCount;
        private long notApplicableCount;
        private long applicableCount;
        private double scorePercentage;
        private String scoreBasis;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class SeverityReportResponse {
        private Map<String, Long> countsBySeverity;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class IssuesSummaryResponse {
        private long totalIssues;
        private long criticalIssues;
        private long highPriorityIssues;
        private long resolvedIssues;
        private long pendingIssues;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class WebsiteReportResponse {
        private List<WebsiteIssueStat> websiteStats;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class AuditReportResponse {
        private List<MonthlyAuditStat> monthlyStats;
    }
}
