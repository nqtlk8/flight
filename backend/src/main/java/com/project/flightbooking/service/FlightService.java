package com.project.flightbooking.service;

import com.project.flightbooking.dto.response.FlightDto;
import com.project.flightbooking.dto.request.CreateFlightRequest;
import java.time.LocalDate;
import java.util.List;

public interface FlightService {
    List<FlightDto> searchFlights(String departureCode, String arrivalCode, LocalDate departureDate);
    List<FlightDto> getAllFlights();
    FlightDto createFlight(CreateFlightRequest request);
    FlightDto getFlightById(Long id);
}
