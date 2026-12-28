package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.AssignmentDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import org.springframework.data.domain.Pageable;

public interface AssignmentService {
    AssignmentResponse assignIssue(AssignmentRequest request, Long assignedByUserId);
    PagedResponse<AssignmentResponse> getAssignments(Long developerId, Pageable pageable);
    AssignmentResponse updateAssignment(Long id, AssignmentRequest request);
}
