package com.accessibility.tracker.service.impl;

import com.accessibility.tracker.dto.IssueDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.entity.AccessibilityRule;
import com.accessibility.tracker.entity.AuditIssue;
import com.accessibility.tracker.entity.AuditSession;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.enums.IssueSeverity;
import com.accessibility.tracker.enums.IssueStatus;
import com.accessibility.tracker.exception.ResourceNotFoundException;
import com.accessibility.tracker.repository.AccessibilityRuleRepository;
import com.accessibility.tracker.repository.AuditIssueRepository;
import com.accessibility.tracker.repository.AuditSessionRepository;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.service.IssueService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class IssueServiceImpl implements IssueService {

    private final AuditIssueRepository issueRepository;
    private final AuditSessionRepository auditSessionRepository;
    private final AccessibilityRuleRepository ruleRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public IssueResponse createIssue(IssueRequest request, Long currentUserId) {
        AuditSession session = auditSessionRepository.findById(request.getSessionId())
                .orElseThrow(() -> new ResourceNotFoundException("Audit session not found with id: " + request.getSessionId()));
        User creator = userRepository.findById(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + currentUserId));

        AccessibilityRule rule = null;
        if (request.getRuleId() != null) {
            rule = ruleRepository.findById(request.getRuleId())
                    .orElseThrow(() -> new ResourceNotFoundException("Rule not found with id: " + request.getRuleId()));
        }

        AuditIssue issue = AuditIssue.builder()
                .session(session)
                .rule(rule)
                .issueTitle(request.getIssueTitle().trim())
                .description(request.getDescription())
                .affectedPageUrl(request.getAffectedPageUrl().trim())
                .suggestedSolution(request.getSuggestedSolution())
                .severity(request.getSeverity())
                .status(request.getStatus() != null ? request.getStatus() : IssueStatus.OPEN)
                .createdBy(creator)
                .build();

        return toResponse(issueRepository.save(issue));
    }

    @Override
    public PagedResponse<IssueResponse> getIssues(String search, IssueSeverity severity, IssueStatus status, Long websiteId, Long auditId, Pageable pageable) {
        Page<AuditIssue> page;
        if (StringUtils.hasText(search)) {
            String term = search.trim();
            page = issueRepository.findByIssueTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(term, term, pageable);
        } else if (severity != null) {
            page = issueRepository.findBySeverity(severity, pageable);
        } else if (status != null) {
            page = issueRepository.findByStatus(status, pageable);
        } else if (auditId != null) {
            page = issueRepository.findBySessionSessionId(auditId, pageable);
        } else if (websiteId != null) {
            page = issueRepository.findBySessionWebsiteWebsiteId(websiteId, pageable);
        } else {
            page = issueRepository.findAll(pageable);
        }

        return PagedResponse.<IssueResponse>builder()
                .content(page.getContent().stream().map(this::toResponse).toList())
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .last(page.isLast())
                .build();
    }

    @Override
    public IssueResponse getIssueById(Long id) {
        return toResponse(issueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with id: " + id)));
    }

    @Override
    @Transactional
    public IssueResponse updateIssue(Long id, IssueRequest request) {
        AuditIssue issue = issueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with id: " + id));

        if (request.getRuleId() != null) {
            AccessibilityRule rule = ruleRepository.findById(request.getRuleId())
                    .orElseThrow(() -> new ResourceNotFoundException("Rule not found with id: " + request.getRuleId()));
            issue.setRule(rule);
        }

        issue.setIssueTitle(request.getIssueTitle().trim());
        issue.setDescription(request.getDescription());
        issue.setAffectedPageUrl(request.getAffectedPageUrl().trim());
        issue.setSuggestedSolution(request.getSuggestedSolution());
        issue.setSeverity(request.getSeverity());
        if (request.getStatus() != null) {
            issue.setStatus(request.getStatus());
        }
        return toResponse(issueRepository.save(issue));
    }

    @Override
    @Transactional
    public void deleteIssue(Long id) {
        AuditIssue issue = issueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with id: " + id));
        issueRepository.delete(issue);
    }

    private IssueResponse toResponse(AuditIssue issue) {
        return IssueResponse.builder()
                .issueId(issue.getIssueId())
                .sessionId(issue.getSession().getSessionId())
                .websiteId(issue.getSession().getWebsite().getWebsiteId())
                .websiteName(issue.getSession().getWebsite().getWebsiteName())
                .ruleId(issue.getRule() != null ? issue.getRule().getRuleId() : null)
                .ruleName(issue.getRule() != null ? issue.getRule().getRuleName() : null)
                .issueTitle(issue.getIssueTitle())
                .description(issue.getDescription())
                .affectedPageUrl(issue.getAffectedPageUrl())
                .suggestedSolution(issue.getSuggestedSolution())
                .severity(issue.getSeverity())
                .status(issue.getStatus())
                .createdById(issue.getCreatedBy().getUserId())
                .createdByName(issue.getCreatedBy().getFullName())
                .createdAt(issue.getCreatedAt())
                .updatedAt(issue.getUpdatedAt())
                .build();
    }
}
