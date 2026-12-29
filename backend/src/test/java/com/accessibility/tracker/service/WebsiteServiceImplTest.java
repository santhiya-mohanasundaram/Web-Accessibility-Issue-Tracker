package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.WebsiteDtos.*;
import com.accessibility.tracker.entity.WebProject;
import com.accessibility.tracker.entity.Website;
import com.accessibility.tracker.enums.WebsiteEnvironment;
import com.accessibility.tracker.exception.DuplicateResourceException;
import com.accessibility.tracker.repository.WebProjectRepository;
import com.accessibility.tracker.repository.WebsiteRepository;
import com.accessibility.tracker.service.impl.WebsiteServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class WebsiteServiceImplTest {

    @Mock private WebsiteRepository websiteRepository;
    @Mock private WebProjectRepository projectRepository;
    @InjectMocks private WebsiteServiceImpl websiteService;

    @Test
    void registerWebsite_duplicateUrlThrowsConflict() {
        WebProject project = WebProject.builder().projectId(1L).projectName("Portal").build();
        when(projectRepository.findById(1L)).thenReturn(Optional.of(project));
        when(websiteRepository.existsByProjectProjectIdAndWebsiteUrlIgnoreCase(1L, "https://example.com"))
                .thenReturn(true);

        WebsiteRequest req = WebsiteRequest.builder()
                .projectId(1L)
                .websiteName("Example")
                .websiteUrl("https://example.com")
                .environment(WebsiteEnvironment.PRODUCTION)
                .build();

        assertThrows(DuplicateResourceException.class, () -> websiteService.registerWebsite(req));
        verify(websiteRepository, never()).save(any(Website.class));
    }
}
