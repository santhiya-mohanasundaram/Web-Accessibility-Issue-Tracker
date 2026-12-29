package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.NotificationDtos.NotificationResponse;
import com.accessibility.tracker.entity.Notification;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.exception.UnauthorizedAccessException;
import com.accessibility.tracker.repository.NotificationRepository;
import com.accessibility.tracker.service.impl.NotificationServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class NotificationServiceImplTest {

    @Mock private NotificationRepository notificationRepository;
    @InjectMocks private NotificationServiceImpl notificationService;

    @Test
    void markAsRead_ownerSucceedsAndOtherUserThrows() {
        Notification notification = Notification.builder()
                .notificationId(1L)
                .user(User.builder().userId(4L).build())
                .title("Assigned")
                .message("New task")
                .isRead(false)
                .build();
        when(notificationRepository.findById(1L)).thenReturn(Optional.of(notification));
        when(notificationRepository.save(any(Notification.class))).thenAnswer(inv -> inv.getArgument(0));

        assertThrows(UnauthorizedAccessException.class, () -> notificationService.markAsRead(1L, 9L));
        NotificationResponse response = notificationService.markAsRead(1L, 4L);
        assertTrue(response.isRead());
    }
}
