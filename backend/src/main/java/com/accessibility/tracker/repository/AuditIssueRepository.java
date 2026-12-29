package com.accessibility.tracker.repository;

import com.accessibility.tracker.entity.AuditIssue;
import com.accessibility.tracker.enums.IssueSeverity;
import com.accessibility.tracker.enums.IssueStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface AuditIssueRepository extends JpaRepository<AuditIssue, Long> {
    Page<AuditIssue> findBySeverity(IssueSeverity severity, Pageable pageable);
    Page<AuditIssue> findByStatus(IssueStatus status, Pageable pageable);
    Page<AuditIssue> findBySessionSessionId(Long sessionId, Pageable pageable);
    Page<AuditIssue> findBySessionWebsiteWebsiteId(Long websiteId, Pageable pageable);
    Page<AuditIssue> findByIssueTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(String title, String desc, Pageable pageable);

    long countBySeverity(IssueSeverity severity);
    long countByStatusIn(List<IssueStatus> statuses);

    @Query("SELECT i.severity, COUNT(i) FROM AuditIssue i GROUP BY i.severity")
    List<Object[]> countIssuesBySeverity();

    @Query("SELECT i.session.website.websiteId, i.session.website.websiteName, COUNT(i) FROM AuditIssue i " +
           "WHERE (:projectId IS NULL OR i.session.website.project.projectId = :projectId) " +
           "GROUP BY i.session.website.websiteId, i.session.website.websiteName")
    List<Object[]> countIssuesByWebsite(@Param("projectId") Long projectId);
}
