package com.smartlogisticsplatform.driver.controller;

import com.smartlogisticsplatform.driver.model.Driver;
import com.smartlogisticsplatform.driver.service.DriverService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/drivers")
public class DriverController {
  @Autowired
  private DriverService driverService;

  @GetMapping
  public List<Driver> getAllDrivers() {
    return driverService.getAllDrivers();
  }

  @GetMapping("/{id}")
  public ResponseEntity<Driver> getDriverById(@PathVariable Long id) {
    return driverService.getDriverById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
  }

  @PostMapping
  public Driver createDriver(@RequestBody Driver driver) {
    return driverService.createDriver(driver);
  }

  @PutMapping("/{id}")
  public Driver updateDriver(@PathVariable Long id, @RequestBody Driver driver) {
    return driverService.updateDriver(id, driver);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> deleteDriver(@PathVariable Long id) {
    driverService.deleteDriver(id);
    return ResponseEntity.noContent().build();
  }
}
