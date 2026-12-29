package com.accessibility.tracker.controller;

import com.accessibility.tracker.dto.AssignmentDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.security.CustomUserDetails;
import com.accessibility.tracker.service.AssignmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/assignments")
@RequiredArgsConstructor
public class AssignmentController {

    private final AssignmentService assignmentService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'PROJECT_OWNER', 'AUDITOR')")
    public ResponseEntity<AssignmentResponse> assignIssue(
            @Valid @RequestBody AssignmentRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(assignmentService.assignIssue(request, userDetails.getUserId()));
    }

    @GetMapping
    public ResponseEntity<PagedResponse<AssignmentResponse>> getAssignments(
            @RequestParam(required = false) Long developerId,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(assignmentService.getAssignments(developerId, pageable));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'PROJECT_OWNER', 'DEVELOPER')")
    public ResponseEntity<AssignmentResponse> updateAssignment(
            @PathVariable Long id,
            @Valid @RequestBody AssignmentRequest request) {
        return ResponseEntity.ok(assignmentService.updateAssignment(id, request));
    }
}
