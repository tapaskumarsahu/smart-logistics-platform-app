package com.smartlogisticsplatform.shipment.repository;

import com.smartlogisticsplatform.shipment.model.Shipment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ShipmentRepository extends JpaRepository<Shipment, Long> {
}
