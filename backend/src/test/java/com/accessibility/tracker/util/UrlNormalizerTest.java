package com.accessibility.tracker.util;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class UrlNormalizerTest {

    @Test
    void normalize_lowercasesHostAndStripsTrailingSlash() {
        assertEquals("https://example.com/docs", UrlNormalizer.normalize("  HTTPS://EXAMPLE.COM/docs/  "));
    }
}
