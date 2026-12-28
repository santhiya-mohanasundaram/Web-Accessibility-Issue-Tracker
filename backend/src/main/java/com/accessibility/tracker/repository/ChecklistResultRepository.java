package com.accessibility.tracker.repository;

import com.accessibility.tracker.entity.ChecklistResult;
import com.accessibility.tracker.enums.ChecklistStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChecklistResultRepository extends JpaRepository<ChecklistResult, Long> {
    List<ChecklistResult> findBySessionSessionId(Long sessionId);
    List<ChecklistResult> findBySessionWebsiteWebsiteId(Long websiteId);
    long countBySessionSessionIdAndStatus(Long sessionId, ChecklistStatus status);
    boolean existsBySessionSessionIdAndRuleRuleId(Long sessionId, Long ruleId);
}
