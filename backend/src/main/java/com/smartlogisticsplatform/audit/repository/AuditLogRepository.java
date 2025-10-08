package com.smartlogisticsplatform.audit.repository;

import com.smartlogisticsplatform.audit.model.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
}
