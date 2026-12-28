package com.accessibility.tracker.repository;

import com.accessibility.tracker.entity.FixVerification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FixVerificationRepository extends JpaRepository<FixVerification, Long> {
    Page<FixVerification> findByIssueIssueIdOrderByVerificationDateDesc(Long issueId, Pageable pageable);
    List<FixVerification> findByIssueIssueId(Long issueId);
}
