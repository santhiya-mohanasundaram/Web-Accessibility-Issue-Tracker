package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.AuditDtos.AuditResponse;
import com.accessibility.tracker.entity.AuditSession;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.entity.Website;
import com.accessibility.tracker.enums.AuditStatus;
import com.accessibility.tracker.repository.AuditSessionRepository;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.repository.WebsiteRepository;
import com.accessibility.tracker.service.impl.AuditServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuditServiceImplTest {

    @Mock private AuditSessionRepository auditSessionRepository;
    @Mock private WebsiteRepository websiteRepository;
    @Mock private UserRepository userRepository;
    @InjectMocks private AuditServiceImpl auditService;

    @Test
    void startAndCompleteAudit_updateStatusAndMarkManual() {
        AuditSession session = AuditSession.builder()
                .sessionId(5L)
                .website(Website.builder().websiteId(2L).websiteName("Docs").build())
                .auditor(User.builder().userId(3L).fullName("Auditor").build())
                .auditDate(LocalDate.now())
                .status(AuditStatus.PLANNED)
                .build();
        when(auditSessionRepository.findById(5L)).thenReturn(Optional.of(session));
        when(auditSessionRepository.save(any(AuditSession.class))).thenAnswer(inv -> inv.getArgument(0));

        AuditResponse started = auditService.startAudit(5L);
        assertEquals(AuditStatus.IN_PROGRESS, started.getStatus());
        assertEquals("MANUAL_AUDIT", started.getAssessmentType());

        AuditResponse completed = auditService.completeAudit(5L);
        assertEquals(AuditStatus.COMPLETED, completed.getStatus());
    }
}
