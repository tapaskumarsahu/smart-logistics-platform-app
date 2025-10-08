package com.smartlogisticsplatform.driver.repository;

import com.smartlogisticsplatform.driver.model.Driver;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DriverRepository extends JpaRepository<Driver, Long> {
}
