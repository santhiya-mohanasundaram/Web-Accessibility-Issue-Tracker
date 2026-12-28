package com.accessibility.tracker.dto;

import com.accessibility.tracker.enums.IssueSeverity;
import com.accessibility.tracker.enums.IssueStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.time.LocalDateTime;

public class IssueDtos {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class IssueRequest {
        @NotNull(message = "Audit session ID is required")
        private Long sessionId;

        private Long ruleId;

        @NotBlank(message = "Issue title is required")
        @Size(max = 200)
        private String issueTitle;

        @NotBlank(message = "Description is required")
        private String description;

        @NotBlank(message = "Affected page URL is required")
        @Size(max = 500)
        private String affectedPageUrl;

        private String suggestedSolution;

        @NotNull(message = "Severity is required")
        private IssueSeverity severity;

        private IssueStatus status;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class IssueResponse {
        private Long issueId;
        private Long sessionId;
        private Long websiteId;
        private String websiteName;
        private Long ruleId;
        private String ruleName;
        private String issueTitle;
        private String description;
        private String affectedPageUrl;
        private String suggestedSolution;
        private IssueSeverity severity;
        private IssueStatus status;
        private Long createdById;
        private String createdByName;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
    }
}
