package com.accessibility.tracker.service.impl;

import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.dto.VerificationDtos.*;
import com.accessibility.tracker.entity.AuditIssue;
import com.accessibility.tracker.entity.FixVerification;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.enums.IssueStatus;
import com.accessibility.tracker.enums.VerificationResult;
import com.accessibility.tracker.exception.ResourceNotFoundException;
import com.accessibility.tracker.repository.AuditIssueRepository;
import com.accessibility.tracker.repository.FixVerificationRepository;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.service.VerificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class VerificationServiceImpl implements VerificationService {

    private final FixVerificationRepository verificationRepository;
    private final AuditIssueRepository issueRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public VerificationResponse createVerification(VerificationRequest request, Long verifiedByUserId) {
        AuditIssue issue = issueRepository.findById(request.getIssueId())
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with id: " + request.getIssueId()));
        User verifier = userRepository.findById(verifiedByUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + verifiedByUserId));

        VerificationResult result = request.getResult() != null ? request.getResult() : VerificationResult.PENDING;

        FixVerification verification = FixVerification.builder()
                .issue(issue)
                .verifiedBy(verifier)
                .result(result)
                .comments(request.getComments())
                .build();

        updateIssueStatusForVerification(issue, result);
        return toResponse(verificationRepository.save(verification));
    }

    @Override
    public PagedResponse<VerificationResponse> getVerifications(Long issueId, Pageable pageable) {
        Page<FixVerification> page = issueId != null
                ? verificationRepository.findByIssueIssueIdOrderByVerificationDateDesc(issueId, pageable)
                : verificationRepository.findAll(pageable);

        return PagedResponse.<VerificationResponse>builder()
                .content(page.getContent().stream().map(this::toResponse).toList())
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .last(page.isLast())
                .build();
    }

    @Override
    @Transactional
    public VerificationResponse updateVerification(Long id, VerificationRequest request, Long verifiedByUserId) {
        FixVerification verification = verificationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Verification record not found with id: " + id));
        User verifier = userRepository.findById(verifiedByUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + verifiedByUserId));

        if (request.getResult() != null) {
            verification.setResult(request.getResult());
            updateIssueStatusForVerification(verification.getIssue(), request.getResult());
        }
        verification.setComments(request.getComments());
        verification.setVerifiedBy(verifier);
        return toResponse(verificationRepository.save(verification));
    }

    private void updateIssueStatusForVerification(AuditIssue issue, VerificationResult result) {
        if (result == VerificationResult.VERIFIED) {
            issue.setStatus(IssueStatus.VERIFIED);
        } else if (result == VerificationResult.REJECTED) {
            issue.setStatus(IssueStatus.REJECTED);
        } else if (result == VerificationResult.PENDING) {
            issue.setStatus(IssueStatus.FIXED);
        }
        issueRepository.save(issue);
    }

    private VerificationResponse toResponse(FixVerification verification) {
        return VerificationResponse.builder()
                .verificationId(verification.getVerificationId())
                .issueId(verification.getIssue().getIssueId())
                .issueTitle(verification.getIssue().getIssueTitle())
                .verifiedById(verification.getVerifiedBy().getUserId())
                .verifiedByName(verification.getVerifiedBy().getFullName())
                .verificationDate(verification.getVerificationDate())
                .result(verification.getResult())
                .comments(verification.getComments())
                .build();
    }
}
