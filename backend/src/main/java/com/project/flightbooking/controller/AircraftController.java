package com.project.flightbooking.controller;
import com.project.flightbooking.dto.response.AircraftDto;
import com.project.flightbooking.service.AircraftService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/aircrafts")
@CrossOrigin(origins = "*")
public class AircraftController {

    @Autowired
    private AircraftService aircraftService;

    @GetMapping
    public ResponseEntity<List<AircraftDto>> getAllAircrafts() {
        return ResponseEntity.ok(aircraftService.getAllAircrafts());
    }
}
