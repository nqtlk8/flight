package com.project.flightbooking.controller;

import com.project.flightbooking.dto.request.CreateFlightRequest;
import com.project.flightbooking.dto.response.FlightDto;
import com.project.flightbooking.service.FlightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/flights")
@CrossOrigin(origins = "*")
public class AdminFlightController {

    @Autowired
    private FlightService flightService;

    @GetMapping
    public ResponseEntity<List<FlightDto>> getAllFlights() {
        return ResponseEntity.ok(flightService.getAllFlights());
    }

    @PostMapping
    public ResponseEntity<FlightDto> createFlight(@RequestBody CreateFlightRequest request) {
        return ResponseEntity.ok(flightService.createFlight(request));
    }
}
