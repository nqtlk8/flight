package com.project.flightbooking.service;

import com.project.flightbooking.dto.response.AirportDto;
import java.util.List;

public interface AirportService {
    List<AirportDto> getAllAirports();
}
