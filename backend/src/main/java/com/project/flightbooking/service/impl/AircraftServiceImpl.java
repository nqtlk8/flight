package com.project.flightbooking.service.impl;
import com.project.flightbooking.dto.response.AircraftDto;
import com.project.flightbooking.entity.Aircraft;
import com.project.flightbooking.repository.AircraftRepository;
import com.project.flightbooking.service.AircraftService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AircraftServiceImpl implements AircraftService {
    @Autowired
    private AircraftRepository aircraftRepository;

    @Override
    public List<AircraftDto> getAllAircrafts() {
        return aircraftRepository.findAll().stream().map(aircraft -> {
            AircraftDto dto = new AircraftDto();
            dto.setId(aircraft.getId());
            dto.setModel(aircraft.getModel());
            dto.setTotalSeats(aircraft.getTotalSeats());
            return dto;
        }).collect(Collectors.toList());
    }
}
