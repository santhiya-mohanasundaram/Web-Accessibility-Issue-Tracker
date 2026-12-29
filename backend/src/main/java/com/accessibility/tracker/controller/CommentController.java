package com.accessibility.tracker.controller;

import com.accessibility.tracker.dto.CommentDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.security.CustomUserDetails;
import com.accessibility.tracker.service.CommentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class CommentController {

    private final CommentService commentService;

    @PostMapping("/issues/{issueId}/comments")
    public ResponseEntity<CommentResponse> addComment(
            @PathVariable Long issueId,
            @Valid @RequestBody CommentRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(commentService.addComment(issueId, request, userDetails.getUserId()));
    }

    @GetMapping("/issues/{issueId}/comments")
    public ResponseEntity<PagedResponse<CommentResponse>> getCommentsByIssue(
            @PathVariable Long issueId,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(commentService.getCommentsByIssue(issueId, pageable));
    }

    @PutMapping("/comments/{id}")
    public ResponseEntity<CommentResponse> updateComment(
            @PathVariable Long id,
            @Valid @RequestBody CommentRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        boolean isAdmin = hasRole(userDetails, "ROLE_ADMIN");
        return ResponseEntity.ok(commentService.updateComment(id, request, userDetails.getUserId(), isAdmin));
    }

    @DeleteMapping("/comments/{id}")
    public ResponseEntity<Void> deleteComment(
            @PathVariable Long id,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        boolean isAdmin = hasRole(userDetails, "ROLE_ADMIN");
        commentService.deleteComment(id, userDetails.getUserId(), isAdmin);
        return ResponseEntity.noContent().build();
    }

    private boolean hasRole(CustomUserDetails userDetails, String role) {
        return userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals(role));
    }
}
