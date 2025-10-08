package com.smartlogisticsplatform.shipment.service;

import com.smartlogisticsplatform.shipment.model.Shipment;
import com.smartlogisticsplatform.shipment.repository.ShipmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ShipmentService {
  @Autowired
  private ShipmentRepository shipmentRepository;

  public List<Shipment> getAllShipments() {
    return shipmentRepository.findAll();
  }

  public Optional<Shipment> getShipmentById(Long id) {
    return shipmentRepository.findById(id);
  }

  public Shipment createShipment(Shipment shipment) {
    return shipmentRepository.save(shipment);
  }

  public Shipment updateShipment(Long id, Shipment shipment) {
    shipment.setId(id);
    return shipmentRepository.save(shipment);
  }

  public void deleteShipment(Long id) {
    shipmentRepository.deleteById(id);
  }
}
