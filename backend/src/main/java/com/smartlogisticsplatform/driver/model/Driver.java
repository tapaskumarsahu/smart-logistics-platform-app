package com.smartlogisticsplatform.driver.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Driver {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @OneToOne
  @JoinColumn(name = "user_id")
  private com.smartlogisticsplatform.auth.model.User user;

  @ManyToOne
  @JoinColumn(name = "vehicle_id")
  private com.smartlogisticsplatform.vehicle.model.Vehicle vehicle;

  private String contactInfo;
}
