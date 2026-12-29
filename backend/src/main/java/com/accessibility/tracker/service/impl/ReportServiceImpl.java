package com.accessibility.tracker.service.impl;

import com.accessibility.tracker.dto.ReportDtos.*;
import com.accessibility.tracker.entity.ChecklistResult;
import com.accessibility.tracker.enums.ChecklistStatus;
import com.accessibility.tracker.enums.IssueSeverity;
import com.accessibility.tracker.enums.IssueStatus;
import com.accessibility.tracker.repository.*;
import com.accessibility.tracker.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final WebProjectRepository projectRepository;
    private final WebsiteRepository websiteRepository;
    private final AuditSessionRepository auditSessionRepository;
    private final AuditIssueRepository issueRepository;
    private final ChecklistResultRepository checklistResultRepository;

    private static final String MANUAL_SCORE_DISCLAIMER =
            "Calculated from manually assessed applicable checklist results (PASSED / (PASSED + FAILED + NEEDS_REVIEW)). " +
            "This score does not constitute certified WCAG compliance.";

    @Override
    public DashboardReportResponse getDashboardReport() {
        long resolved = issueRepository.countByStatusIn(List.of(IssueStatus.FIXED, IssueStatus.VERIFIED));
        long pending = issueRepository.countByStatusIn(List.of(IssueStatus.OPEN, IssueStatus.ASSIGNED, IssueStatus.IN_PROGRESS, IssueStatus.REJECTED));

        return DashboardReportResponse.builder()
                .totalProjects(projectRepository.count())
                .totalWebsites(websiteRepository.count())
                .totalAudits(auditSessionRepository.count())
                .totalIssues(issueRepository.count())
                .criticalIssues(issueRepository.countBySeverity(IssueSeverity.CRITICAL))
                .highPriorityIssues(issueRepository.countBySeverity(IssueSeverity.HIGH))
                .resolvedIssues(resolved)
                .pendingIssues(pending)
                .disclaimer(MANUAL_SCORE_DISCLAIMER)
                .build();
    }

    @Override
    public IssuesSummaryResponse getIssuesReport() {
        long resolved = issueRepository.countByStatusIn(List.of(IssueStatus.FIXED, IssueStatus.VERIFIED));
        long pending = issueRepository.countByStatusIn(List.of(IssueStatus.OPEN, IssueStatus.ASSIGNED, IssueStatus.IN_PROGRESS, IssueStatus.REJECTED));

        return IssuesSummaryResponse.builder()
                .totalIssues(issueRepository.count())
                .criticalIssues(issueRepository.countBySeverity(IssueSeverity.CRITICAL))
                .highPriorityIssues(issueRepository.countBySeverity(IssueSeverity.HIGH))
                .resolvedIssues(resolved)
                .pendingIssues(pending)
                .build();
    }

    @Override
    public SeverityReportResponse getSeverityReport() {
        Map<String, Long> map = new LinkedHashMap<>();
        for (IssueSeverity severity : IssueSeverity.values()) {
            map.put(severity.name(), 0L);
        }
        for (Object[] row : issueRepository.countIssuesBySeverity()) {
            map.put(row[0].toString(), ((Number) row[1]).longValue());
        }
        return SeverityReportResponse.builder().countsBySeverity(map).build();
    }

    @Override
    public WebsiteReportResponse getWebsiteReport(Long projectId) {
        List<WebsiteIssueStat> stats = issueRepository.countIssuesByWebsite(projectId).stream()
                .map(row -> WebsiteIssueStat.builder()
                        .websiteId(((Number) row[0]).longValue())
                        .websiteName((String) row[1])
                        .issueCount(((Number) row[2]).longValue())
                        .build())
                .toList();
        return WebsiteReportResponse.builder().websiteStats(stats).build();
    }

    @Override
    public AuditReportResponse getAuditReport(LocalDate startDate, LocalDate endDate) {
        List<MonthlyAuditStat> stats = auditSessionRepository.countMonthlyAudits(startDate, endDate).stream()
                .map(row -> MonthlyAuditStat.builder()
                        .month(String.valueOf(row[0]))
                        .auditCount(((Number) row[1]).longValue())
                        .build())
                .toList();
        return AuditReportResponse.builder().monthlyStats(stats).build();
    }

    @Override
    public AccessibilityScoreResponse getAccessibilityScore(Long websiteId, Long sessionId) {
        List<ChecklistResult> results;
        if (sessionId != null) {
            results = checklistResultRepository.findBySessionSessionId(sessionId);
        } else if (websiteId != null) {
            results = checklistResultRepository.findBySessionWebsiteWebsiteId(websiteId);
        } else {
            results = checklistResultRepository.findAll();
        }

        long passed = results.stream().filter(r -> r.getStatus() == ChecklistStatus.PASSED).count();
        long failed = results.stream().filter(r -> r.getStatus() == ChecklistStatus.FAILED).count();
        long needsReview = results.stream().filter(r -> r.getStatus() == ChecklistStatus.NEEDS_REVIEW).count();
        long notApplicable = results.stream().filter(r -> r.getStatus() == ChecklistStatus.NOT_APPLICABLE).count();
        long applicable = passed + failed + needsReview;

        double percentage = applicable > 0
                ? Math.round((passed * 10000.0) / applicable) / 100.0
                : 0.0;

        return AccessibilityScoreResponse.builder()
                .websiteId(websiteId)
                .passedCount(passed)
                .failedCount(failed)
                .needsReviewCount(needsReview)
                .notApplicableCount(notApplicable)
                .applicableCount(applicable)
                .scorePercentage(percentage)
                .scoreBasis(MANUAL_SCORE_DISCLAIMER)
                .build();
    }
}
