package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.CommentDtos.CommentRequest;
import com.accessibility.tracker.entity.IssueComment;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.exception.UnauthorizedAccessException;
import com.accessibility.tracker.repository.AuditIssueRepository;
import com.accessibility.tracker.repository.IssueCommentRepository;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.service.impl.CommentServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CommentServiceImplTest {

    @Mock private IssueCommentRepository commentRepository;
    @Mock private AuditIssueRepository issueRepository;
    @Mock private UserRepository userRepository;
    @InjectMocks private CommentServiceImpl commentService;

    @Test
    void deleteComment_byAnotherNonAdminUserThrowsForbidden() {
        IssueComment comment = IssueComment.builder()
                .commentId(10L)
                .user(User.builder().userId(1L).build())
                .comment("Original")
                .build();
        when(commentRepository.findById(10L)).thenReturn(Optional.of(comment));

        assertThrows(UnauthorizedAccessException.class, () -> commentService.deleteComment(10L, 99L, false));
        assertThrows(UnauthorizedAccessException.class,
                () -> commentService.updateComment(10L, new CommentRequest("Edit"), 99L, false));
    }
}
