package com.accessibility.tracker.service.impl;

import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.dto.WebsiteDtos.*;
import com.accessibility.tracker.entity.WebProject;
import com.accessibility.tracker.entity.Website;
import com.accessibility.tracker.enums.WebsiteEnvironment;
import com.accessibility.tracker.exception.DuplicateResourceException;
import com.accessibility.tracker.exception.ResourceNotFoundException;
import com.accessibility.tracker.repository.WebProjectRepository;
import com.accessibility.tracker.repository.WebsiteRepository;
import com.accessibility.tracker.service.WebsiteService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class WebsiteServiceImpl implements WebsiteService {

    private final WebsiteRepository websiteRepository;
    private final WebProjectRepository projectRepository;

    @Override
    @Transactional
    public WebsiteResponse registerWebsite(WebsiteRequest request) {
        WebProject project = projectRepository.findById(request.getProjectId())
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + request.getProjectId()));

        String normalizedUrl = request.getWebsiteUrl().trim();
        if (websiteRepository.existsByProjectProjectIdAndWebsiteUrlIgnoreCase(project.getProjectId(), normalizedUrl)) {
            throw new DuplicateResourceException("This website URL is already registered in the selected project");
        }

        Website website = Website.builder()
                .project(project)
                .websiteName(request.getWebsiteName().trim())
                .websiteUrl(normalizedUrl)
                .environment(request.getEnvironment())
                .category(request.getCategory())
                .description(request.getDescription())
                .build();

        return toResponse(websiteRepository.save(website));
    }

    @Override
    public PagedResponse<WebsiteResponse> getWebsites(Long projectId, WebsiteEnvironment environment, String search, Pageable pageable) {
        Page<Website> page;
        if (StringUtils.hasText(search)) {
            String term = search.trim();
            page = websiteRepository.findByWebsiteNameContainingIgnoreCaseOrWebsiteUrlContainingIgnoreCase(term, term, pageable);
        } else if (projectId != null && environment != null) {
            page = websiteRepository.findByProjectProjectIdAndEnvironment(projectId, environment, pageable);
        } else if (projectId != null) {
            page = websiteRepository.findByProjectProjectId(projectId, pageable);
        } else if (environment != null) {
            page = websiteRepository.findByEnvironment(environment, pageable);
        } else {
            page = websiteRepository.findAll(pageable);
        }

        return PagedResponse.<WebsiteResponse>builder()
                .content(page.getContent().stream().map(this::toResponse).toList())
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .last(page.isLast())
                .build();
    }

    @Override
    public WebsiteResponse getWebsiteById(Long id) {
        return toResponse(websiteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Website not found with id: " + id)));
    }

    @Override
    @Transactional
    public WebsiteResponse updateWebsite(Long id, WebsiteRequest request) {
        Website website = websiteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Website not found with id: " + id));

        WebProject project = projectRepository.findById(request.getProjectId())
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + request.getProjectId()));

        String normalizedUrl = request.getWebsiteUrl().trim();
        if (!website.getWebsiteUrl().equalsIgnoreCase(normalizedUrl)
                && websiteRepository.existsByProjectProjectIdAndWebsiteUrlIgnoreCase(project.getProjectId(), normalizedUrl)) {
            throw new DuplicateResourceException("This website URL is already registered in the selected project");
        }

        website.setProject(project);
        website.setWebsiteName(request.getWebsiteName().trim());
        website.setWebsiteUrl(normalizedUrl);
        website.setEnvironment(request.getEnvironment());
        website.setCategory(request.getCategory());
        website.setDescription(request.getDescription());

        return toResponse(websiteRepository.save(website));
    }

    @Override
    @Transactional
    public void deleteWebsite(Long id) {
        Website website = websiteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Website not found with id: " + id));
        websiteRepository.delete(website);
    }

    private WebsiteResponse toResponse(Website website) {
        return WebsiteResponse.builder()
                .websiteId(website.getWebsiteId())
                .projectId(website.getProject().getProjectId())
                .projectName(website.getProject().getProjectName())
                .websiteName(website.getWebsiteName())
                .websiteUrl(website.getWebsiteUrl())
                .environment(website.getEnvironment())
                .category(website.getCategory())
                .description(website.getDescription())
                .createdAt(website.getCreatedAt())
                .updatedAt(website.getUpdatedAt())
                .build();
    }
}
