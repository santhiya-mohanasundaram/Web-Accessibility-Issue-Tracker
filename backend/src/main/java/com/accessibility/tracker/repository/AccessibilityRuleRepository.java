package com.accessibility.tracker.repository;

import com.accessibility.tracker.entity.AccessibilityRule;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AccessibilityRuleRepository extends JpaRepository<AccessibilityRule, Long> {
    Optional<AccessibilityRule> findByRuleCode(String ruleCode);
}
