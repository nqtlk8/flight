package com.project.flightbooking.service;
import com.project.flightbooking.dto.response.AircraftDto;
import java.util.List;

public interface AircraftService {
    List<AircraftDto> getAllAircrafts();
}
