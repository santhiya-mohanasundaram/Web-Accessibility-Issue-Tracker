package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.IssueDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.enums.IssueSeverity;
import com.accessibility.tracker.enums.IssueStatus;
import org.springframework.data.domain.Pageable;

public interface IssueService {
    IssueResponse createIssue(IssueRequest request, Long currentUserId);
    PagedResponse<IssueResponse> getIssues(String search, IssueSeverity severity, IssueStatus status, Long websiteId, Long auditId, Pageable pageable);
    IssueResponse getIssueById(Long id);
    IssueResponse updateIssue(Long id, IssueRequest request);
    void deleteIssue(Long id);
}
