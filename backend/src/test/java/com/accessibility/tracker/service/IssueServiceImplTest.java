package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.IssueDtos.*;
import com.accessibility.tracker.entity.*;
import com.accessibility.tracker.enums.IssueSeverity;
import com.accessibility.tracker.enums.IssueStatus;
import com.accessibility.tracker.repository.*;
import com.accessibility.tracker.service.impl.IssueServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class IssueServiceImplTest {

    @Mock private AuditIssueRepository issueRepository;
    @Mock private AuditSessionRepository auditSessionRepository;
    @Mock private AccessibilityRuleRepository ruleRepository;
    @Mock private UserRepository userRepository;
    @InjectMocks private IssueServiceImpl issueService;

    @Test
    void createIssue_defaultsStatusToOpen() {
        Website website = Website.builder().websiteId(1L).websiteName("Main Site").build();
        AuditSession session = AuditSession.builder().sessionId(10L).website(website).build();
        User creator = User.builder().userId(2L).fullName("Auditor").build();

        when(auditSessionRepository.findById(10L)).thenReturn(Optional.of(session));
        when(userRepository.findById(2L)).thenReturn(Optional.of(creator));
        when(issueRepository.save(any(AuditIssue.class))).thenAnswer(inv -> {
            AuditIssue i = inv.getArgument(0);
            i.setIssueId(99L);
            return i;
        });

        IssueRequest req = IssueRequest.builder()
                .sessionId(10L)
                .issueTitle("Missing alt text")
                .description("Hero image lacks alt attribute")
                .affectedPageUrl("https://example.com/")
                .severity(IssueSeverity.HIGH)
                .build();

        IssueResponse res = issueService.createIssue(req, 2L);
        assertEquals(99L, res.getIssueId());
        assertEquals(IssueStatus.OPEN, res.getStatus());
        assertEquals(IssueSeverity.HIGH, res.getSeverity());
    }
}
