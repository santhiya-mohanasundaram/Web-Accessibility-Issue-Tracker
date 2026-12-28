package com.accessibility.tracker.config;

import com.accessibility.tracker.entity.AccessibilityRule;
import com.accessibility.tracker.entity.Role;
import com.accessibility.tracker.enums.RoleName;
import com.accessibility.tracker.repository.AccessibilityRuleRepository;
import com.accessibility.tracker.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final AccessibilityRuleRepository ruleRepository;

    @Override
    public void run(String... args) {
        for (RoleName roleName : RoleName.values()) {
            roleRepository.findByName(roleName)
                    .orElseGet(() -> roleRepository.save(Role.builder().name(roleName).build()));
        }

        List<AccessibilityRule> defaultRules = List.of(
                AccessibilityRule.builder()
                        .ruleCode("ALT-TEXT")
                        .ruleName("Missing Image Alternative Text")
                        .category("Perceivable")
                        .wcagReference("WCAG 2.1 - 1.1.1")
                        .description("Ensure all meaningful images include descriptive alt text.")
                        .build(),
                AccessibilityRule.builder()
                        .ruleCode("COLOR-CONTRAST")
                        .ruleName("Insufficient Colour Contrast")
                        .category("Perceivable")
                        .wcagReference("WCAG 2.1 - 1.4.3")
                        .description("Ensure text and interactive elements meet minimum contrast ratios.")
                        .build(),
                AccessibilityRule.builder()
                        .ruleCode("FORM-LABELS")
                        .ruleName("Missing Form Labels")
                        .category("Understandable")
                        .wcagReference("WCAG 2.1 - 3.3.2")
                        .description("Ensure every form control has a properly associated visible label.")
                        .build(),
                AccessibilityRule.builder()
                        .ruleCode("KEYBOARD-NAV")
                        .ruleName("Keyboard Navigation")
                        .category("Operable")
                        .wcagReference("WCAG 2.1 - 2.1.1")
                        .description("Ensure all functionality is operable through a keyboard interface.")
                        .build(),
                AccessibilityRule.builder()
                        .ruleCode("HEADING-STRUCT")
                        .ruleName("Heading Structure")
                        .category("Perceivable")
                        .wcagReference("WCAG 2.1 - 1.3.1")
                        .description("Ensure headings follow a logical sequential hierarchy without skipped levels.")
                        .build(),
                AccessibilityRule.builder()
                        .ruleCode("LINK-ACCESS")
                        .ruleName("Link Accessibility")
                        .category("Operable")
                        .wcagReference("WCAG 2.1 - 2.4.4")
                        .description("Ensure link text clearly describes the link destination or purpose.")
                        .build(),
                AccessibilityRule.builder()
                        .ruleCode("SCREEN-READER")
                        .ruleName("Screen Reader Compatibility")
                        .category("Robust")
                        .wcagReference("WCAG 2.1 - 4.1.2")
                        .description("Ensure ARIA roles, names, and states are exposed properly to assistive technologies.")
                        .build(),
                AccessibilityRule.builder()
                        .ruleCode("NAV-ACCESS")
                        .ruleName("Navigation Accessibility")
                        .category("Operable")
                        .wcagReference("WCAG 2.1 - 2.4.1")
                        .description("Ensure consistent navigation landmarks and skip-navigation mechanisms are present.")
                        .build()
        );

        for (AccessibilityRule rule : defaultRules) {
            ruleRepository.findByRuleCode(rule.getRuleCode())
                    .orElseGet(() -> ruleRepository.save(rule));
        }
    }
}
