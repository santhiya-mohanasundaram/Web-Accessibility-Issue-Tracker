package com.accessibility.tracker.dto;

import com.accessibility.tracker.enums.ProjectStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.time.LocalDateTime;

public class ProjectDtos {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class ProjectRequest {
        @NotBlank(message = "Project name is required")
        @Size(max = 150)
        private String projectName;

        private String description;
        private Long ownerId;
        private ProjectStatus status;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class ProjectResponse {
        private Long projectId;
        private String projectName;
        private String description;
        private Long ownerId;
        private String ownerName;
        private ProjectStatus status;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
    }
}
