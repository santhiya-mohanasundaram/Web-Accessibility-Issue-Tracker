package com.accessibility.tracker.controller;

import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.dto.WebsiteDtos.*;
import com.accessibility.tracker.enums.WebsiteEnvironment;
import com.accessibility.tracker.service.WebsiteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/websites")
@RequiredArgsConstructor
public class WebsiteController {

    private final WebsiteService websiteService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'PROJECT_OWNER')")
    public ResponseEntity<WebsiteResponse> registerWebsite(@Valid @RequestBody WebsiteRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(websiteService.registerWebsite(request));
    }

    @GetMapping
    public ResponseEntity<PagedResponse<WebsiteResponse>> getWebsites(
            @RequestParam(required = false) Long projectId,
            @RequestParam(required = false) WebsiteEnvironment environment,
            @RequestParam(required = false) String search,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(websiteService.getWebsites(projectId, environment, search, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<WebsiteResponse> getWebsiteById(@PathVariable Long id) {
        return ResponseEntity.ok(websiteService.getWebsiteById(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'PROJECT_OWNER')")
    public ResponseEntity<WebsiteResponse> updateWebsite(
            @PathVariable Long id,
            @Valid @RequestBody WebsiteRequest request) {
        return ResponseEntity.ok(websiteService.updateWebsite(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'PROJECT_OWNER')")
    public ResponseEntity<Void> deleteWebsite(@PathVariable Long id) {
        websiteService.deleteWebsite(id);
        return ResponseEntity.noContent().build();
    }
}
