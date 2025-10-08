package com.smartlogisticsplatform.shipment.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Shipment {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String origin;
  private String destination;
  private String status;
  private LocalDateTime createdAt;

  @ManyToOne
  @JoinColumn(name = "assigned_driver_id")
  private com.smartlogisticsplatform.driver.model.Driver assignedDriver;
}
