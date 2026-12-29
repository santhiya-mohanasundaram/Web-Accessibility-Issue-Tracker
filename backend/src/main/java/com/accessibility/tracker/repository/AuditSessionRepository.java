package com.accessibility.tracker.repository;

import com.accessibility.tracker.entity.AuditSession;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface AuditSessionRepository extends JpaRepository<AuditSession, Long> {
    Page<AuditSession> findByWebsiteWebsiteId(Long websiteId, Pageable pageable);
    Page<AuditSession> findByAuditorUserId(Long auditorId, Pageable pageable);

    @Query("SELECT FUNCTION('DATE_FORMAT', a.auditDate, '%Y-%m') AS month, COUNT(a) FROM AuditSession a " +
           "WHERE (:startDate IS NULL OR a.auditDate >= :startDate) " +
           "AND (:endDate IS NULL OR a.auditDate <= :endDate) " +
           "GROUP BY FUNCTION('DATE_FORMAT', a.auditDate, '%Y-%m') ORDER BY month")
    List<Object[]> countMonthlyAudits(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);
}
