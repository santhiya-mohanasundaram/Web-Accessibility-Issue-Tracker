package com.accessibility.tracker.service.impl;

import com.accessibility.tracker.dto.ChecklistDtos.*;
import com.accessibility.tracker.entity.AccessibilityRule;
import com.accessibility.tracker.entity.AuditSession;
import com.accessibility.tracker.entity.ChecklistResult;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.exception.DuplicateResourceException;
import com.accessibility.tracker.exception.ResourceNotFoundException;
import com.accessibility.tracker.repository.AccessibilityRuleRepository;
import com.accessibility.tracker.repository.AuditSessionRepository;
import com.accessibility.tracker.repository.ChecklistResultRepository;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.service.ChecklistService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ChecklistServiceImpl implements ChecklistService {

    private final ChecklistResultRepository checklistResultRepository;
    private final AuditSessionRepository auditSessionRepository;
    private final AccessibilityRuleRepository ruleRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public ChecklistResultResponse createResult(ChecklistResultRequest request, Long currentUserId) {
        if (checklistResultRepository.existsBySessionSessionIdAndRuleRuleId(request.getSessionId(), request.getRuleId())) {
            throw new DuplicateResourceException("Checklist result already exists for this audit session and rule");
        }
        AuditSession session = auditSessionRepository.findById(request.getSessionId())
                .orElseThrow(() -> new ResourceNotFoundException("Audit session not found with id: " + request.getSessionId()));
        AccessibilityRule rule = ruleRepository.findById(request.getRuleId())
                .orElseThrow(() -> new ResourceNotFoundException("Accessibility rule not found with id: " + request.getRuleId()));
        User user = userRepository.findById(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + currentUserId));

        ChecklistResult result = ChecklistResult.builder()
                .session(session)
                .rule(rule)
                .status(request.getStatus())
                .notes(request.getNotes())
                .checkedBy(user)
                .build();

        return toResponse(checklistResultRepository.save(result));
    }

    @Override
    public List<ChecklistResultResponse> getResultsByAudit(Long auditId) {
        return checklistResultRepository.findBySessionSessionId(auditId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public ChecklistResultResponse updateResult(Long id, ChecklistResultRequest request, Long currentUserId) {
        ChecklistResult result = checklistResultRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Checklist result not found with id: " + id));
        User user = userRepository.findById(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + currentUserId));

        result.setStatus(request.getStatus());
        result.setNotes(request.getNotes());
        result.setCheckedBy(user);
        return toResponse(checklistResultRepository.save(result));
    }

    @Override
    @Transactional
    public void deleteResult(Long id) {
        ChecklistResult result = checklistResultRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Checklist result not found with id: " + id));
        checklistResultRepository.delete(result);
    }

    private ChecklistResultResponse toResponse(ChecklistResult result) {
        return ChecklistResultResponse.builder()
                .resultId(result.getResultId())
                .sessionId(result.getSession().getSessionId())
                .ruleId(result.getRule().getRuleId())
                .ruleCode(result.getRule().getRuleCode())
                .ruleName(result.getRule().getRuleName())
                .wcagReference(result.getRule().getWcagReference())
                .status(result.getStatus())
                .notes(result.getNotes())
                .checkedById(result.getCheckedBy() != null ? result.getCheckedBy().getUserId() : null)
                .checkedByName(result.getCheckedBy() != null ? result.getCheckedBy().getFullName() : null)
                .createdAt(result.getCreatedAt())
                .updatedAt(result.getUpdatedAt())
                .build();
    }
}
