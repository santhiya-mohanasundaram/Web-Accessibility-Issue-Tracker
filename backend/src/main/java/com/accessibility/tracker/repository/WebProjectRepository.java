package com.accessibility.tracker.repository;

import com.accessibility.tracker.entity.WebProject;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WebProjectRepository extends JpaRepository<WebProject, Long> {
    Page<WebProject> findByProjectNameContainingIgnoreCase(String keyword, Pageable pageable);
    Page<WebProject> findByOwnerUserId(Long ownerId, Pageable pageable);
}
