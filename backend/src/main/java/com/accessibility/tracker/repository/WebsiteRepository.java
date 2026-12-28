package com.accessibility.tracker.repository;

import com.accessibility.tracker.entity.Website;
import com.accessibility.tracker.enums.WebsiteEnvironment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WebsiteRepository extends JpaRepository<Website, Long> {
    boolean existsByProjectProjectIdAndWebsiteUrlIgnoreCase(Long projectId, String websiteUrl);
    Page<Website> findByProjectProjectId(Long projectId, Pageable pageable);
    Page<Website> findByEnvironment(WebsiteEnvironment environment, Pageable pageable);
    Page<Website> findByProjectProjectIdAndEnvironment(Long projectId, WebsiteEnvironment environment, Pageable pageable);
    Page<Website> findByWebsiteNameContainingIgnoreCaseOrWebsiteUrlContainingIgnoreCase(String name, String url, Pageable pageable);
}
