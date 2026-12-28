package com.accessibility.tracker.dto;

import com.accessibility.tracker.enums.AssignmentStatus;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class AssignmentDtos {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class AssignmentRequest {
        @NotNull(message = "Issue ID is required")
        private Long issueId;

        @NotNull(message = "Assignee user ID is required")
        private Long assignedTo;

        private LocalDate dueDate;
        private AssignmentStatus status;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class AssignmentResponse {
        private Long assignmentId;
        private Long issueId;
        private String issueTitle;
        private Long assignedToId;
        private String assignedToName;
        private Long assignedById;
        private String assignedByName;
        private LocalDateTime assignedDate;
        private LocalDate dueDate;
        private AssignmentStatus status;
    }
}
