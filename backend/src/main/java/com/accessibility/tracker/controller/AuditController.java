package com.accessibility.tracker.controller;

import com.accessibility.tracker.dto.AuditDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.security.CustomUserDetails;
import com.accessibility.tracker.service.AuditService;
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
@RequestMapping("/api/v1/audits")
@RequiredArgsConstructor
public class AuditController {

    private final AuditService auditService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR', 'PROJECT_OWNER')")
    public ResponseEntity<AuditResponse> createAudit(
            @Valid @RequestBody AuditRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(auditService.createAudit(request, userDetails.getUserId()));
    }

    @GetMapping
    public ResponseEntity<PagedResponse<AuditResponse>> getAllAudits(
            @RequestParam(required = false) Long websiteId,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(auditService.getAllAudits(websiteId, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<AuditResponse> getAuditById(@PathVariable Long id) {
        return ResponseEntity.ok(auditService.getAuditById(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR')")
    public ResponseEntity<AuditResponse> updateAudit(
            @PathVariable Long id,
            @Valid @RequestBody AuditRequest request) {
        return ResponseEntity.ok(auditService.updateAudit(id, request));
    }

    @PostMapping("/{id}/start")
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR')")
    public ResponseEntity<AuditResponse> startAudit(@PathVariable Long id) {
        return ResponseEntity.ok(auditService.startAudit(id));
    }

    @PostMapping("/{id}/complete")
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR')")
    public ResponseEntity<AuditResponse> completeAudit(@PathVariable Long id) {
        return ResponseEntity.ok(auditService.completeAudit(id));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR')")
    public ResponseEntity<Void> deleteAudit(@PathVariable Long id) {
        auditService.deleteAudit(id);
        return ResponseEntity.noContent().build();
    }
}
