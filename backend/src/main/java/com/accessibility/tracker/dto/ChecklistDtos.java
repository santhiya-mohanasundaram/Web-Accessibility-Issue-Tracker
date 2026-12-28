package com.accessibility.tracker.dto;

import com.accessibility.tracker.enums.ChecklistStatus;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDateTime;

public class ChecklistDtos {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class ChecklistResultRequest {
        @NotNull(message = "Audit session ID is required")
        private Long sessionId;

        @NotNull(message = "Rule ID is required")
        private Long ruleId;

        @NotNull(message = "Checklist status is required")
        private ChecklistStatus status;

        private String notes;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class ChecklistResultResponse {
        private Long resultId;
        private Long sessionId;
        private Long ruleId;
        private String ruleCode;
        private String ruleName;
        private String wcagReference;
        private ChecklistStatus status;
        private String notes;
        private Long checkedById;
        private String checkedByName;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
    }
}
