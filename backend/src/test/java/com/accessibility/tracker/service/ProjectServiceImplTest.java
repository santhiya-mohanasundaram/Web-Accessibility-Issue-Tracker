package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.ProjectDtos.*;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.entity.WebProject;
import com.accessibility.tracker.enums.ProjectStatus;
import com.accessibility.tracker.exception.UnauthorizedAccessException;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.repository.WebProjectRepository;
import com.accessibility.tracker.service.impl.ProjectServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ProjectServiceImplTest {

    @Mock private WebProjectRepository projectRepository;
    @Mock private UserRepository userRepository;

    @InjectMocks private ProjectServiceImpl projectService;

    @Test
    void createProject_success() {
        User owner = User.builder().userId(1L).fullName("Owner").build();
        WebProject saved = WebProject.builder()
                .projectId(100L)
                .projectName("Portal")
                .owner(owner)
                .status(ProjectStatus.ACTIVE)
                .build();

        when(userRepository.findById(1L)).thenReturn(Optional.of(owner));
        when(projectRepository.save(any(WebProject.class))).thenReturn(saved);

        ProjectRequest req = ProjectRequest.builder().projectName("Portal").build();
        ProjectResponse res = projectService.createProject(req, 1L);

        assertEquals(100L, res.getProjectId());
        assertEquals("Portal", res.getProjectName());
        assertEquals(ProjectStatus.ACTIVE, res.getStatus());
    }

    @Test
    void updateProject_nonOwnerNonAdmin_throwsForbidden() {
        User owner = User.builder().userId(1L).fullName("Owner").build();
        WebProject project = WebProject.builder().projectId(100L).projectName("Portal").owner(owner).build();
        when(projectRepository.findById(100L)).thenReturn(Optional.of(project));

        ProjectRequest req = ProjectRequest.builder().projectName("Updated").build();
        assertThrows(UnauthorizedAccessException.class, () -> projectService.updateProject(100L, req, 2L, false));
    }
}
