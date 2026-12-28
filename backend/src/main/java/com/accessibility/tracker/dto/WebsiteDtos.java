package com.accessibility.tracker.dto;

import com.accessibility.tracker.enums.WebsiteEnvironment;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.time.LocalDateTime;

public class WebsiteDtos {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class WebsiteRequest {
        @NotNull(message = "Project ID is required")
        private Long projectId;

        @NotBlank(message = "Website name is required")
        @Size(max = 150)
        private String websiteName;

        @NotBlank(message = "Website URL is required")
        @Size(max = 500)
        @Pattern(regexp = "^https?://.+", message = "Website URL must start with http:// or https://")
        private String websiteUrl;

        @NotNull(message = "Environment is required")
        private WebsiteEnvironment environment;

        @Size(max = 100)
        private String category;

        private String description;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class WebsiteResponse {
        private Long websiteId;
        private Long projectId;
        private String projectName;
        private String websiteName;
        private String websiteUrl;
        private WebsiteEnvironment environment;
        private String category;
        private String description;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
    }
}
