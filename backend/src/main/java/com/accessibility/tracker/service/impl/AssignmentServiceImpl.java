package com.accessibility.tracker.service.impl;

import com.accessibility.tracker.dto.AssignmentDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.entity.AuditIssue;
import com.accessibility.tracker.entity.IssueAssignment;
import com.accessibility.tracker.entity.Notification;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.enums.AssignmentStatus;
import com.accessibility.tracker.enums.IssueStatus;
import com.accessibility.tracker.exception.ResourceNotFoundException;
import com.accessibility.tracker.repository.AuditIssueRepository;
import com.accessibility.tracker.repository.IssueAssignmentRepository;
import com.accessibility.tracker.repository.NotificationRepository;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.service.AssignmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AssignmentServiceImpl implements AssignmentService {

    private final IssueAssignmentRepository assignmentRepository;
    private final AuditIssueRepository issueRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    @Override
    @Transactional
    public AssignmentResponse assignIssue(AssignmentRequest request, Long assignedByUserId) {
        AuditIssue issue = issueRepository.findById(request.getIssueId())
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with id: " + request.getIssueId()));
        User assignee = userRepository.findById(request.getAssignedTo())
                .orElseThrow(() -> new ResourceNotFoundException("Assignee user not found with id: " + request.getAssignedTo()));
        User assigner = userRepository.findById(assignedByUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Assigner user not found with id: " + assignedByUserId));

        IssueAssignment assignment = IssueAssignment.builder()
                .issue(issue)
                .assignedTo(assignee)
                .assignedBy(assigner)
                .dueDate(request.getDueDate())
                .status(request.getStatus() != null ? request.getStatus() : AssignmentStatus.ASSIGNED)
                .build();

        if (issue.getStatus() == IssueStatus.OPEN) {
            issue.setStatus(IssueStatus.ASSIGNED);
            issueRepository.save(issue);
        }

        IssueAssignment saved = assignmentRepository.save(assignment);

        notificationRepository.save(Notification.builder()
                .user(assignee)
                .title("New Issue Assigned")
                .message("You have been assigned to issue: " + issue.getIssueTitle())
                .isRead(false)
                .build());

        return toResponse(saved);
    }

    @Override
    public PagedResponse<AssignmentResponse> getAssignments(Long developerId, Pageable pageable) {
        Page<IssueAssignment> page = developerId != null
                ? assignmentRepository.findByAssignedToUserId(developerId, pageable)
                : assignmentRepository.findAll(pageable);

        return PagedResponse.<AssignmentResponse>builder()
                .content(page.getContent().stream().map(this::toResponse).toList())
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .last(page.isLast())
                .build();
    }

    @Override
    @Transactional
    public AssignmentResponse updateAssignment(Long id, AssignmentRequest request) {
        IssueAssignment assignment = assignmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment not found with id: " + id));

        if (request.getAssignedTo() != null && !assignment.getAssignedTo().getUserId().equals(request.getAssignedTo())) {
            User newAssignee = userRepository.findById(request.getAssignedTo())
                    .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + request.getAssignedTo()));
            assignment.setAssignedTo(newAssignee);
            assignment.setStatus(AssignmentStatus.REASSIGNED);
        }
        if (request.getDueDate() != null) {
            assignment.setDueDate(request.getDueDate());
        }
        if (request.getStatus() != null) {
            assignment.setStatus(request.getStatus());
        }
        return toResponse(assignmentRepository.save(assignment));
    }

    private AssignmentResponse toResponse(IssueAssignment assignment) {
        return AssignmentResponse.builder()
                .assignmentId(assignment.getAssignmentId())
                .issueId(assignment.getIssue().getIssueId())
                .issueTitle(assignment.getIssue().getIssueTitle())
                .assignedToId(assignment.getAssignedTo().getUserId())
                .assignedToName(assignment.getAssignedTo().getFullName())
                .assignedById(assignment.getAssignedBy().getUserId())
                .assignedByName(assignment.getAssignedBy().getFullName())
                .assignedDate(assignment.getAssignedDate())
                .dueDate(assignment.getDueDate())
                .status(assignment.getStatus())
                .build();
    }
}
