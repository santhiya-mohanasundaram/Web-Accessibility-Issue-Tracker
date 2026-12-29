package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.dto.VerificationDtos.*;
import org.springframework.data.domain.Pageable;

public interface VerificationService {
    VerificationResponse createVerification(VerificationRequest request, Long verifiedByUserId);
    PagedResponse<VerificationResponse> getVerifications(Long issueId, Pageable pageable);
    VerificationResponse updateVerification(Long id, VerificationRequest request, Long verifiedByUserId);
}
