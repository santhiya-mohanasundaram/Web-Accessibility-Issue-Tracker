package com.accessibility.tracker.util;

import java.net.URI;

public final class UrlNormalizer {

    private UrlNormalizer() {
    }

    public static String normalize(String rawUrl) {
        if (rawUrl == null || rawUrl.isBlank()) {
            return rawUrl;
        }
        String trimmed = rawUrl.trim();
        URI uri = URI.create(trimmed);
        String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase() : "https";
        String host = uri.getHost() != null ? uri.getHost().toLowerCase() : "";
        String path = uri.getRawPath() != null && uri.getRawPath().endsWith("/") && uri.getRawPath().length() > 1
                ? uri.getRawPath().substring(0, uri.getRawPath().length() - 1)
                : (uri.getRawPath() != null ? uri.getRawPath() : "");
        return scheme + "://" + host + (uri.getPort() > 0 ? ":" + uri.getPort() : "") + path;
    }
}
