package com.accessibility.tracker.controller;

import com.accessibility.tracker.entity.AccessibilityRule;
import com.accessibility.tracker.repository.AccessibilityRuleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/rules")
@RequiredArgsConstructor
public class AccessibilityRuleController {

    private final AccessibilityRuleRepository ruleRepository;

    @GetMapping
    public ResponseEntity<List<AccessibilityRule>> getAllRules() {
        return ResponseEntity.ok(ruleRepository.findAll());
    }
}
