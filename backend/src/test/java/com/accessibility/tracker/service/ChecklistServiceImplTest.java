package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.ChecklistDtos.ChecklistResultRequest;
import com.accessibility.tracker.enums.ChecklistStatus;
import com.accessibility.tracker.exception.DuplicateResourceException;
import com.accessibility.tracker.repository.AccessibilityRuleRepository;
import com.accessibility.tracker.repository.AuditSessionRepository;
import com.accessibility.tracker.repository.ChecklistResultRepository;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.service.impl.ChecklistServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ChecklistServiceImplTest {

    @Mock private ChecklistResultRepository checklistResultRepository;
    @Mock private AuditSessionRepository auditSessionRepository;
    @Mock private AccessibilityRuleRepository ruleRepository;
    @Mock private UserRepository userRepository;
    @InjectMocks private ChecklistServiceImpl checklistService;

    @Test
    void createResult_duplicateSessionRuleThrowsConflict() {
        when(checklistResultRepository.existsBySessionSessionIdAndRuleRuleId(1L, 2L)).thenReturn(true);
        ChecklistResultRequest req = ChecklistResultRequest.builder()
                .sessionId(1L)
                .ruleId(2L)
                .status(ChecklistStatus.PASSED)
                .build();
        assertThrows(DuplicateResourceException.class, () -> checklistService.createResult(req, 10L));
    }
}
