package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.ChecklistDtos.*;
import java.util.List;

public interface ChecklistService {
    ChecklistResultResponse createResult(ChecklistResultRequest request, Long currentUserId);
    List<ChecklistResultResponse> getResultsByAudit(Long auditId);
    ChecklistResultResponse updateResult(Long id, ChecklistResultRequest request, Long currentUserId);
    void deleteResult(Long id);
}
