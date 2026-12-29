package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.VerificationDtos.VerificationRequest;
import com.accessibility.tracker.entity.*;
import com.accessibility.tracker.enums.IssueStatus;
import com.accessibility.tracker.enums.VerificationResult;
import com.accessibility.tracker.repository.*;
import com.accessibility.tracker.service.impl.VerificationServiceImpl;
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
class VerificationServiceImplTest {

    @Mock private FixVerificationRepository verificationRepository;
    @Mock private AuditIssueRepository issueRepository;
    @Mock private UserRepository userRepository;
    @InjectMocks private VerificationServiceImpl verificationService;

    @Test
    void createVerification_updatesIssueStatusToVerified() {
        AuditIssue issue = AuditIssue.builder().issueId(5L).issueTitle("Label missing").status(IssueStatus.FIXED).build();
        User auditor = User.builder().userId(8L).fullName("Auditor").build();

        when(issueRepository.findById(5L)).thenReturn(Optional.of(issue));
        when(userRepository.findById(8L)).thenReturn(Optional.of(auditor));
        when(verificationRepository.save(any(FixVerification.class))).thenAnswer(inv -> inv.getArgument(0));

        VerificationRequest req = VerificationRequest.builder()
                .issueId(5L)
                .result(VerificationResult.VERIFIED)
                .comments("Verified manually")
                .build();

        verificationService.createVerification(req, 8L);
        assertEquals(IssueStatus.VERIFIED, issue.getStatus());
    }
}
