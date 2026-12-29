package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.ReportDtos.AccessibilityScoreResponse;
import com.accessibility.tracker.entity.ChecklistResult;
import com.accessibility.tracker.enums.ChecklistStatus;
import com.accessibility.tracker.repository.*;
import com.accessibility.tracker.service.impl.ReportServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ReportServiceImplTest {

    @Mock private WebProjectRepository projectRepository;
    @Mock private WebsiteRepository websiteRepository;
    @Mock private AuditSessionRepository auditSessionRepository;
    @Mock private AuditIssueRepository issueRepository;
    @Mock private ChecklistResultRepository checklistResultRepository;

    @InjectMocks private ReportServiceImpl reportService;

    @Test
    void getAccessibilityScore_excludesNotApplicable() {
        List<ChecklistResult> results = List.of(
                ChecklistResult.builder().status(ChecklistStatus.PASSED).build(),
                ChecklistResult.builder().status(ChecklistStatus.PASSED).build(),
                ChecklistResult.builder().status(ChecklistStatus.PASSED).build(),
                ChecklistResult.builder().status(ChecklistStatus.FAILED).build(),
                ChecklistResult.builder().status(ChecklistStatus.NOT_APPLICABLE).build()
        );
        when(checklistResultRepository.findBySessionSessionId(1L)).thenReturn(results);

        AccessibilityScoreResponse score = reportService.getAccessibilityScore(null, 1L);

        assertEquals(3, score.getPassedCount());
        assertEquals(1, score.getFailedCount());
        assertEquals(1, score.getNotApplicableCount());
        assertEquals(4, score.getApplicableCount());
        assertEquals(75.0, score.getScorePercentage());
        assertTrue(score.getScoreBasis().contains("does not constitute certified WCAG compliance"));
    }
}
