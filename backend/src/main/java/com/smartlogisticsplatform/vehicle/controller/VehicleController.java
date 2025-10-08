package com.smartlogisticsplatform.vehicle.controller;

import com.smartlogisticsplatform.vehicle.model.Vehicle;
import com.smartlogisticsplatform.vehicle.service.VehicleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/vehicles")
public class VehicleController {
  @Autowired
  private VehicleService vehicleService;

  @GetMapping
  public List<Vehicle> getAllVehicles() {
    return vehicleService.getAllVehicles();
  }

  @GetMapping("/{id}")
  public ResponseEntity<Vehicle> getVehicleById(@PathVariable Long id) {
    return vehicleService.getVehicleById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
  }

  @PostMapping
  public Vehicle createVehicle(@RequestBody Vehicle vehicle) {
    return vehicleService.createVehicle(vehicle);
  }

  @PutMapping("/{id}")
  public Vehicle updateVehicle(@PathVariable Long id, @RequestBody Vehicle vehicle) {
    return vehicleService.updateVehicle(id, vehicle);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> deleteVehicle(@PathVariable Long id) {
    vehicleService.deleteVehicle(id);
    return ResponseEntity.noContent().build();
  }
}
