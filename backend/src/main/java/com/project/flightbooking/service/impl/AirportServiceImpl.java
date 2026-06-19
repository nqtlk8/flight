package com.project.flightbooking.service.impl;

import com.project.flightbooking.dto.response.AirportDto;
import com.project.flightbooking.entity.Airport;
import com.project.flightbooking.repository.AirportRepository;
import com.project.flightbooking.service.AirportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AirportServiceImpl implements AirportService {
    
    @Autowired
    private AirportRepository airportRepository;

    @Override
    public List<AirportDto> getAllAirports() {
        return airportRepository.findAll().stream().map(airport -> {
            AirportDto dto = new AirportDto();
            dto.setCode(airport.getCode());
            dto.setName(airport.getName());
            return dto;
        }).collect(Collectors.toList());
    }
}
