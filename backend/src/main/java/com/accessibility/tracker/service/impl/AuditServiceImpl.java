package com.accessibility.tracker.service.impl;

import com.accessibility.tracker.dto.AuditDtos.*;
import com.accessibility.tracker.dto.PagedResponse;
import com.accessibility.tracker.entity.AuditSession;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.entity.Website;
import com.accessibility.tracker.enums.AuditStatus;
import com.accessibility.tracker.exception.ResourceNotFoundException;
import com.accessibility.tracker.repository.AuditSessionRepository;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.repository.WebsiteRepository;
import com.accessibility.tracker.service.AuditService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuditServiceImpl implements AuditService {

    private final AuditSessionRepository auditSessionRepository;
    private final WebsiteRepository websiteRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public AuditResponse createAudit(AuditRequest request, Long currentUserId) {
        Website website = websiteRepository.findById(request.getWebsiteId())
                .orElseThrow(() -> new ResourceNotFoundException("Website not found with id: " + request.getWebsiteId()));
        Long auditorId = request.getAuditorId() != null ? request.getAuditorId() : currentUserId;
        User auditor = userRepository.findById(auditorId)
                .orElseThrow(() -> new ResourceNotFoundException("Auditor not found with id: " + auditorId));

        AuditSession session = AuditSession.builder()
                .website(website)
                .auditor(auditor)
                .auditDate(request.getAuditDate())
                .status(request.getStatus() != null ? request.getStatus() : AuditStatus.PLANNED)
                .description(request.getDescription())
                .build();

        return toResponse(auditSessionRepository.save(session));
    }

    @Override
    public PagedResponse<AuditResponse> getAllAudits(Long websiteId, Pageable pageable) {
        Page<AuditSession> page = websiteId != null
                ? auditSessionRepository.findByWebsiteWebsiteId(websiteId, pageable)
                : auditSessionRepository.findAll(pageable);

        return PagedResponse.<AuditResponse>builder()
                .content(page.getContent().stream().map(this::toResponse).toList())
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .last(page.isLast())
                .build();
    }

    @Override
    public AuditResponse getAuditById(Long id) {
        return toResponse(auditSessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Audit session not found with id: " + id)));
    }

    @Override
    @Transactional
    public AuditResponse updateAudit(Long id, AuditRequest request) {
        AuditSession session = auditSessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Audit session not found with id: " + id));
        Website website = websiteRepository.findById(request.getWebsiteId())
                .orElseThrow(() -> new ResourceNotFoundException("Website not found with id: " + request.getWebsiteId()));

        session.setWebsite(website);
        session.setAuditDate(request.getAuditDate());
        session.setDescription(request.getDescription());
        if (request.getStatus() != null) {
            session.setStatus(request.getStatus());
        }
        return toResponse(auditSessionRepository.save(session));
    }

    @Override
    @Transactional
    public AuditResponse startAudit(Long id) {
        AuditSession session = auditSessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Audit session not found with id: " + id));
        session.setStatus(AuditStatus.IN_PROGRESS);
        return toResponse(auditSessionRepository.save(session));
    }

    @Override
    @Transactional
    public AuditResponse completeAudit(Long id) {
        AuditSession session = auditSessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Audit session not found with id: " + id));
        session.setStatus(AuditStatus.COMPLETED);
        return toResponse(auditSessionRepository.save(session));
    }

    @Override
    @Transactional
    public void deleteAudit(Long id) {
        AuditSession session = auditSessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Audit session not found with id: " + id));
        auditSessionRepository.delete(session);
    }

    private AuditResponse toResponse(AuditSession session) {
        return AuditResponse.builder()
                .sessionId(session.getSessionId())
                .websiteId(session.getWebsite().getWebsiteId())
                .websiteName(session.getWebsite().getWebsiteName())
                .auditorId(session.getAuditor().getUserId())
                .auditorName(session.getAuditor().getFullName())
                .auditDate(session.getAuditDate())
                .status(session.getStatus())
                .description(session.getDescription())
                .assessmentType("MANUAL_AUDIT")
                .createdAt(session.getCreatedAt())
                .build();
    }
}
