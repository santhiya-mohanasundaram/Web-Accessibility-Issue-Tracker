package com.accessibility.tracker.util;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class AccessibilityScoreCalculatorTest {

    @Test
    void calculatePercentage_handlesZeroApplicable() {
        assertEquals(0.0, AccessibilityScoreCalculator.calculatePercentage(0, 0, 0));
    }

    @Test
    void calculatePercentage_computesRoundedPercentage() {
        assertEquals(66.67, AccessibilityScoreCalculator.calculatePercentage(2, 1, 0));
    }
}
