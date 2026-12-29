package com.accessibility.tracker.dto;

import com.accessibility.tracker.enums.VerificationResult;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDateTime;

public class VerificationDtos {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class VerificationRequest {
        @NotNull(message = "Issue ID is required")
        private Long issueId;

        private VerificationResult result;
        private String comments;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class VerificationResponse {
        private Long verificationId;
        private Long issueId;
        private String issueTitle;
        private Long verifiedById;
        private String verifiedByName;
        private LocalDateTime verificationDate;
        private VerificationResult result;
        private String comments;
    }
}
