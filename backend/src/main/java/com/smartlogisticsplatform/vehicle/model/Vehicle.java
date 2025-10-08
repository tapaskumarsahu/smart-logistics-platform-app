package com.smartlogisticsplatform.vehicle.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Vehicle {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String licensePlate;
  private String type;
  private String status;
  private String currentLocation;
}
