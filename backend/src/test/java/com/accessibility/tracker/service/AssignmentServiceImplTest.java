package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.AssignmentDtos.*;
import com.accessibility.tracker.entity.*;
import com.accessibility.tracker.enums.IssueStatus;
import com.accessibility.tracker.repository.*;
import com.accessibility.tracker.service.impl.AssignmentServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AssignmentServiceImplTest {

    @Mock private IssueAssignmentRepository assignmentRepository;
    @Mock private AuditIssueRepository issueRepository;
    @Mock private UserRepository userRepository;
    @Mock private NotificationRepository notificationRepository;
    @InjectMocks private AssignmentServiceImpl assignmentService;

    @Test
    void assignIssue_transitionsOpenIssueAndSendsNotification() {
        AuditIssue issue = AuditIssue.builder().issueId(1L).issueTitle("Low contrast").status(IssueStatus.OPEN).build();
        User dev = User.builder().userId(2L).fullName("Dev").build();
        User owner = User.builder().userId(3L).fullName("Owner").build();

        when(issueRepository.findById(1L)).thenReturn(Optional.of(issue));
        when(userRepository.findById(2L)).thenReturn(Optional.of(dev));
        when(userRepository.findById(3L)).thenReturn(Optional.of(owner));
        when(assignmentRepository.save(any(IssueAssignment.class))).thenAnswer(inv -> inv.getArgument(0));

        AssignmentResponse res = assignmentService.assignIssue(
                AssignmentRequest.builder().issueId(1L).assignedTo(2L).build(), 3L);

        assertEquals(IssueStatus.ASSIGNED, issue.getStatus());
        assertEquals(2L, res.getAssignedToId());
        verify(notificationRepository).save(any(Notification.class));
    }
}
