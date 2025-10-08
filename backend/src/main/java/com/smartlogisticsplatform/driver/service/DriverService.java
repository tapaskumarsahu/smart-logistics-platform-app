package com.smartlogisticsplatform.driver.service;

import com.smartlogisticsplatform.driver.model.Driver;
import com.smartlogisticsplatform.driver.repository.DriverRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DriverService {
  @Autowired
  private DriverRepository driverRepository;

  public List<Driver> getAllDrivers() {
    return driverRepository.findAll();
  }

  public Optional<Driver> getDriverById(Long id) {
    return driverRepository.findById(id);
  }

  public Driver createDriver(Driver driver) {
    return driverRepository.save(driver);
  }

  public Driver updateDriver(Long id, Driver driver) {
    driver.setId(id);
    return driverRepository.save(driver);
  }

  public void deleteDriver(Long id) {
    driverRepository.deleteById(id);
  }
}
