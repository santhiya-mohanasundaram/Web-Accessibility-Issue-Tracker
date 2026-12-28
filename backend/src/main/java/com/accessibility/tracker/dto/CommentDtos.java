package com.accessibility.tracker.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.LocalDateTime;

public class CommentDtos {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class CommentRequest {
        @NotBlank(message = "Comment text is required")
        private String comment;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class CommentResponse {
        private Long commentId;
        private Long issueId;
        private Long userId;
        private String userName;
        private String comment;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
    }
}
