package com.accessibility.tracker.controller;

import com.accessibility.tracker.dto.ChecklistDtos.*;
import com.accessibility.tracker.security.CustomUserDetails;
import com.accessibility.tracker.service.ChecklistService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/checklists")
@RequiredArgsConstructor
public class ChecklistController {

    private final ChecklistService checklistService;

    @PostMapping("/results")
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR')")
    public ResponseEntity<ChecklistResultResponse> createResult(
            @Valid @RequestBody ChecklistResultRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(checklistService.createResult(request, userDetails.getUserId()));
    }

    @GetMapping("/audit/{auditId}")
    public ResponseEntity<List<ChecklistResultResponse>> getResultsByAudit(@PathVariable Long auditId) {
        return ResponseEntity.ok(checklistService.getResultsByAudit(auditId));
    }

    @PutMapping("/results/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR')")
    public ResponseEntity<ChecklistResultResponse> updateResult(
            @PathVariable Long id,
            @Valid @RequestBody ChecklistResultRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        return ResponseEntity.ok(checklistService.updateResult(id, request, userDetails.getUserId()));
    }

    @DeleteMapping("/results/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR')")
    public ResponseEntity<Void> deleteResult(@PathVariable Long id) {
        checklistService.deleteResult(id);
        return ResponseEntity.noContent().build();
    }
}
