package com.accessibility.tracker.repository;

import com.accessibility.tracker.entity.IssueAssignment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IssueAssignmentRepository extends JpaRepository<IssueAssignment, Long> {
    Page<IssueAssignment> findByAssignedToUserId(Long userId, Pageable pageable);
    List<IssueAssignment> findByIssueIssueId(Long issueId);
}
