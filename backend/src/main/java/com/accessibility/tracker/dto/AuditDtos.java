package com.accessibility.tracker.dto;

import com.accessibility.tracker.enums.AuditStatus;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class AuditDtos {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class AuditRequest {
        @NotNull(message = "Website ID is required")
        private Long websiteId;

        private Long auditorId;

        @NotNull(message = "Audit date is required")
        private LocalDate auditDate;

        private AuditStatus status;
        private String description;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class AuditResponse {
        private Long sessionId;
        private Long websiteId;
        private String websiteName;
        private Long auditorId;
        private String auditorName;
        private LocalDate auditDate;
        private AuditStatus status;
        private String description;
        private String assessmentType;
        private LocalDateTime createdAt;
    }
}
