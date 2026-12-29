package com.accessibility.tracker.controller;

import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.dto.VerificationDtos.*;
import com.accessibility.tracker.security.CustomUserDetails;
import com.accessibility.tracker.service.VerificationService;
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
@RequestMapping("/api/v1/verifications")
@RequiredArgsConstructor
public class VerificationController {

    private final VerificationService verificationService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR')")
    public ResponseEntity<VerificationResponse> createVerification(
            @Valid @RequestBody VerificationRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(verificationService.createVerification(request, userDetails.getUserId()));
    }

    @GetMapping
    public ResponseEntity<PagedResponse<VerificationResponse>> getVerifications(
            @RequestParam(required = false) Long issueId,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(verificationService.getVerifications(issueId, pageable));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR')")
    public ResponseEntity<VerificationResponse> updateVerification(
            @PathVariable Long id,
            @Valid @RequestBody VerificationRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        return ResponseEntity.ok(verificationService.updateVerification(id, request, userDetails.getUserId()));
    }
}
