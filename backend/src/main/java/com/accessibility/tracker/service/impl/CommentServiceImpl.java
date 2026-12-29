package com.accessibility.tracker.service.impl;

import com.accessibility.tracker.dto.CommentDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.entity.AuditIssue;
import com.accessibility.tracker.entity.IssueComment;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.exception.ResourceNotFoundException;
import com.accessibility.tracker.exception.UnauthorizedAccessException;
import com.accessibility.tracker.repository.AuditIssueRepository;
import com.accessibility.tracker.repository.IssueCommentRepository;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.service.CommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CommentServiceImpl implements CommentService {

    private final IssueCommentRepository commentRepository;
    private final AuditIssueRepository issueRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public CommentResponse addComment(Long issueId, CommentRequest request, Long currentUserId) {
        AuditIssue issue = issueRepository.findById(issueId)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with id: " + issueId));
        User user = userRepository.findById(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + currentUserId));

        IssueComment comment = IssueComment.builder()
                .issue(issue)
                .user(user)
                .comment(request.getComment().trim())
                .build();

        return toResponse(commentRepository.save(comment));
    }

    @Override
    public PagedResponse<CommentResponse> getCommentsByIssue(Long issueId, Pageable pageable) {
        Page<IssueComment> page = commentRepository.findByIssueIssueIdOrderByCreatedAtAsc(issueId, pageable);
        return PagedResponse.<CommentResponse>builder()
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
    public CommentResponse updateComment(Long id, CommentRequest request, Long currentUserId, boolean isAdmin) {
        IssueComment comment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment not found with id: " + id));
        if (!isAdmin && !comment.getUser().getUserId().equals(currentUserId)) {
            throw new UnauthorizedAccessException("You can only edit your own comments");
        }
        comment.setComment(request.getComment().trim());
        return toResponse(commentRepository.save(comment));
    }

    @Override
    @Transactional
    public void deleteComment(Long id, Long currentUserId, boolean isAdmin) {
        IssueComment comment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment not found with id: " + id));
        if (!isAdmin && !comment.getUser().getUserId().equals(currentUserId)) {
            throw new UnauthorizedAccessException("You can only delete your own comments");
        }
        commentRepository.delete(comment);
    }

    private CommentResponse toResponse(IssueComment comment) {
        return CommentResponse.builder()
                .commentId(comment.getCommentId())
                .issueId(comment.getIssue().getIssueId())
                .userId(comment.getUser().getUserId())
                .userName(comment.getUser().getFullName())
                .comment(comment.getComment())
                .createdAt(comment.getCreatedAt())
                .updatedAt(comment.getUpdatedAt())
                .build();
    }
}
