package com.accessibility.tracker.entity;

import com.accessibility.tracker.enums.VerificationResult;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "fix_verifications")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FixVerification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "verification_id")
    private Long verificationId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "issue_id", nullable = false, foreignKey = @ForeignKey(name = "fk_fix_verifications_issue"))
    private AuditIssue issue;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "verified_by", nullable = false, foreignKey = @ForeignKey(name = "fk_fix_verifications_user"))
    private User verifiedBy;

    @CreationTimestamp
    @Column(name = "verification_date", nullable = false, updatable = false)
    private LocalDateTime verificationDate;

    @Enumerated(EnumType.STRING)
    @Column(name = "result", nullable = false, length = 30)
    @Builder.Default
    private VerificationResult result = VerificationResult.PENDING;

    @Column(name = "comments", columnDefinition = "TEXT")
    private String comments;
}
