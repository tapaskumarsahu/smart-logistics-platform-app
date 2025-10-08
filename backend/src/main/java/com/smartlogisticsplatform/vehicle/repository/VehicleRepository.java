package com.smartlogisticsplatform.vehicle.repository;

import com.smartlogisticsplatform.vehicle.model.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
}
