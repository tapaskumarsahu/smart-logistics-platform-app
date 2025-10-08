package com.smartlogisticsplatform.audit.service;

import com.smartlogisticsplatform.audit.model.AuditLog;
import com.smartlogisticsplatform.audit.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuditLogService {
  @Autowired
  private AuditLogRepository auditLogRepository;

  public AuditLog logAction(Long userId, String action, String details) {
    AuditLog log = AuditLog.builder()
        .userId(userId)
        .action(action)
        .details(details)
        .timestamp(java.time.LocalDateTime.now())
        .build();
    return auditLogRepository.save(log);
  }
}
