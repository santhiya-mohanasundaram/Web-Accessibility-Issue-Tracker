package com.accessibility.tracker.util;

public final class AccessibilityScoreCalculator {

    private AccessibilityScoreCalculator() {
    }

    public static double calculatePercentage(long passed, long failed, long needsReview) {
        long applicable = passed + failed + needsReview;
        if (applicable <= 0) {
            return 0.0;
        }
        return Math.round((passed * 10000.0) / applicable) / 100.0;
    }
}
