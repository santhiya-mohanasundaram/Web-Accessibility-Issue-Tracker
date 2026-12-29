package com.accessibility.tracker.service.impl;

import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.dto.ProjectDtos.*;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.entity.WebProject;
import com.accessibility.tracker.enums.ProjectStatus;
import com.accessibility.tracker.exception.ResourceNotFoundException;
import com.accessibility.tracker.exception.UnauthorizedAccessException;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.repository.WebProjectRepository;
import com.accessibility.tracker.service.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final WebProjectRepository projectRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public ProjectResponse createProject(ProjectRequest request, Long currentUserId) {
        Long ownerId = request.getOwnerId() != null ? request.getOwnerId() : currentUserId;
        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ResourceNotFoundException("Owner user not found with id: " + ownerId));

        WebProject project = WebProject.builder()
                .projectName(request.getProjectName().trim())
                .description(request.getDescription())
                .owner(owner)
                .status(request.getStatus() != null ? request.getStatus() : ProjectStatus.ACTIVE)
                .build();

        return toResponse(projectRepository.save(project));
    }

    @Override
    public PagedResponse<ProjectResponse> getAllProjects(String search, Pageable pageable) {
        Page<WebProject> page = StringUtils.hasText(search)
                ? projectRepository.findByProjectNameContainingIgnoreCase(search.trim(), pageable)
                : projectRepository.findAll(pageable);
        return PagedResponse.<ProjectResponse>builder()
                .content(page.getContent().stream().map(this::toResponse).toList())
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .last(page.isLast())
                .build();
    }

    @Override
    public ProjectResponse getProjectById(Long id) {
        WebProject project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));
        return toResponse(project);
    }

    @Override
    @Transactional
    public ProjectResponse updateProject(Long id, ProjectRequest request, Long currentUserId, boolean isAdmin) {
        WebProject project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));

        if (!isAdmin && !project.getOwner().getUserId().equals(currentUserId)) {
            throw new UnauthorizedAccessException("You are not authorized to update this project");
        }

        project.setProjectName(request.getProjectName().trim());
        project.setDescription(request.getDescription());
        if (request.getStatus() != null) {
            project.setStatus(request.getStatus());
        }
        if (request.getOwnerId() != null && isAdmin) {
            User newOwner = userRepository.findById(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Owner user not found with id: " + request.getOwnerId()));
            project.setOwner(newOwner);
        }

        return toResponse(projectRepository.save(project));
    }

    @Override
    @Transactional
    public void deleteProject(Long id, Long currentUserId, boolean isAdmin) {
        WebProject project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));

        if (!isAdmin && !project.getOwner().getUserId().equals(currentUserId)) {
            throw new UnauthorizedAccessException("You are not authorized to delete this project");
        }
        projectRepository.delete(project);
    }

    private ProjectResponse toResponse(WebProject project) {
        return ProjectResponse.builder()
                .projectId(project.getProjectId())
                .projectName(project.getProjectName())
                .description(project.getDescription())
                .ownerId(project.getOwner().getUserId())
                .ownerName(project.getOwner().getFullName())
                .status(project.getStatus())
                .createdAt(project.getCreatedAt())
                .updatedAt(project.getUpdatedAt())
                .build();
    }
}
