package com.accessibility.tracker.dto;

import lombok.*;
import java.time.LocalDateTime;

public class NotificationDtos {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class NotificationResponse {
        private Long notificationId;
        private Long userId;
        private String title;
        private String message;
        private boolean read;
        private LocalDateTime createdAt;
    }
}
