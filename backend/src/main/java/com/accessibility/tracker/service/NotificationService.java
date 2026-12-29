package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.NotificationDtos.NotificationResponse;
import com.accessibility.tracker.dto.PagedResponse;
import org.springframework.data.domain.Pageable;

public interface NotificationService {
    PagedResponse<NotificationResponse> getUserNotifications(Long userId, Pageable pageable);
    NotificationResponse markAsRead(Long notificationId, Long userId);
}
