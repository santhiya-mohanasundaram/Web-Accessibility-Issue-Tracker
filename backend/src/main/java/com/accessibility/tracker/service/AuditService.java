package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.AuditDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import org.springframework.data.domain.Pageable;

public interface AuditService {
    AuditResponse createAudit(AuditRequest request, Long currentUserId);
    PagedResponse<AuditResponse> getAllAudits(Long websiteId, Pageable pageable);
    AuditResponse getAuditById(Long id);
    AuditResponse updateAudit(Long id, AuditRequest request);
    AuditResponse startAudit(Long id);
    AuditResponse completeAudit(Long id);
    void deleteAudit(Long id);
}
