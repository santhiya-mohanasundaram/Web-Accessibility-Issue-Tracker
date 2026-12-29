package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.dto.ProjectDtos.*;
import org.springframework.data.domain.Pageable;

public interface ProjectService {
    ProjectResponse createProject(ProjectRequest request, Long currentUserId);
    PagedResponse<ProjectResponse> getAllProjects(String search, Pageable pageable);
    ProjectResponse getProjectById(Long id);
    ProjectResponse updateProject(Long id, ProjectRequest request, Long currentUserId, boolean isAdmin);
    void deleteProject(Long id, Long currentUserId, boolean isAdmin);
}
