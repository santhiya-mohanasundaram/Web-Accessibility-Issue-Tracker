package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.CommentDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import org.springframework.data.domain.Pageable;

public interface CommentService {
    CommentResponse addComment(Long issueId, CommentRequest request, Long currentUserId);
    PagedResponse<CommentResponse> getCommentsByIssue(Long issueId, Pageable pageable);
    CommentResponse updateComment(Long id, CommentRequest request, Long currentUserId, boolean isAdmin);
    void deleteComment(Long id, Long currentUserId, boolean isAdmin);
}
