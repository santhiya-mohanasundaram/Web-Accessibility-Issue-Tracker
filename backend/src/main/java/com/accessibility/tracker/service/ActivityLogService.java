package com.accessibility.tracker.service;

import com.accessibility.tracker.entity.ActivityLog;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.repository.ActivityLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ActivityLogService {

    private final ActivityLogRepository activityLogRepository;

    @Transactional
    public ActivityLog record(User user, String action, String entityType, Long entityId, String details) {
        ActivityLog log = ActivityLog.builder()
                .user(user)
                .action(action)
                .entityType(entityType)
                .entityId(entityId)
                .details(details)
                .build();
        return activityLogRepository.save(log);
    }
}
