package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.dto.WebsiteDtos.*;
import com.accessibility.tracker.enums.WebsiteEnvironment;
import org.springframework.data.domain.Pageable;

public interface WebsiteService {
    WebsiteResponse registerWebsite(WebsiteRequest request);
    PagedResponse<WebsiteResponse> getWebsites(Long projectId, WebsiteEnvironment environment, String search, Pageable pageable);
    WebsiteResponse getWebsiteById(Long id);
    WebsiteResponse updateWebsite(Long id, WebsiteRequest request);
    void deleteWebsite(Long id);
}
