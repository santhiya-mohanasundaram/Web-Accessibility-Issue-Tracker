package com.accessibility.tracker.controller;

import com.accessibility.tracker.dto.IssueDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.enums.IssueSeverity;
import com.accessibility.tracker.enums.IssueStatus;
import com.accessibility.tracker.security.CustomUserDetails;
import com.accessibility.tracker.service.IssueService;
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
@RequestMapping("/api/v1/issues")
@RequiredArgsConstructor
public class IssueController {

    private final IssueService issueService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR', 'PROJECT_OWNER')")
    public ResponseEntity<IssueResponse> createIssue(
            @Valid @RequestBody IssueRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(issueService.createIssue(request, userDetails.getUserId()));
    }

    @GetMapping
    public ResponseEntity<PagedResponse<IssueResponse>> getIssues(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) IssueSeverity severity,
            @RequestParam(required = false) IssueStatus status,
            @RequestParam(required = false) Long websiteId,
            @RequestParam(required = false) Long auditId,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(issueService.getIssues(search, severity, status, websiteId, auditId, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<IssueResponse> getIssueById(@PathVariable Long id) {
        return ResponseEntity.ok(issueService.getIssueById(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR', 'PROJECT_OWNER', 'DEVELOPER')")
    public ResponseEntity<IssueResponse> updateIssue(
            @PathVariable Long id,
            @Valid @RequestBody IssueRequest request) {
        return ResponseEntity.ok(issueService.updateIssue(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'PROJECT_OWNER')")
    public ResponseEntity<Void> deleteIssue(@PathVariable Long id) {
        issueService.deleteIssue(id);
        return ResponseEntity.noContent().build();
    }
}
