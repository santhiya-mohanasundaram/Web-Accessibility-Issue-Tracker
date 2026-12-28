package com.accessibility.tracker.repository;

import com.accessibility.tracker.entity.IssueComment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IssueCommentRepository extends JpaRepository<IssueComment, Long> {
    Page<IssueComment> findByIssueIssueIdOrderByCreatedAtAsc(Long issueId, Pageable pageable);
}
