package com.project.flightbooking.service.impl;

import com.project.flightbooking.dto.response.FlightDto;
import com.project.flightbooking.dto.request.CreateFlightRequest;
import com.project.flightbooking.entity.Flight;
import com.project.flightbooking.entity.Route;
import com.project.flightbooking.repository.AircraftRepository;
import com.project.flightbooking.repository.AirportRepository;
import com.project.flightbooking.repository.FlightRepository;
import com.project.flightbooking.repository.RouteRepository;
import com.project.flightbooking.service.FlightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FlightServiceImpl implements FlightService {

    @Autowired
    private FlightRepository flightRepository;
    
    @Autowired
    private RouteRepository routeRepository;
    
    @Autowired
    private AirportRepository airportRepository;
    
    @Autowired
    private AircraftRepository aircraftRepository;

    @Override
    public List<FlightDto> searchFlights(String departureCode, String arrivalCode, LocalDate departureDate) {
        LocalDateTime startOfDay = departureDate.atStartOfDay();
        LocalDateTime endOfDay = departureDate.atTime(LocalTime.MAX);
        
        List<Flight> flights = flightRepository.searchFlights(departureCode, arrivalCode, startOfDay, endOfDay);
        
        return flights.stream().map(flight -> {
            FlightDto dto = new FlightDto();
            dto.setId(flight.getId());
            dto.setFlightNumber(flight.getFlightNumber());
            dto.setDepartureAirportCode(flight.getRoute().getDepartureAirport().getCode());
            dto.setArrivalAirportCode(flight.getRoute().getArrivalAirport().getCode());
            dto.setDepartureTime(flight.getDepartureTime());
            dto.setBasePrice(flight.getBasePrice());
            if (flight.getAircraft() != null) {
                dto.setAircraftModel(flight.getAircraft().getModel());
            }
            return dto;
        }).collect(Collectors.toList());
    }

    @Override
    public List<FlightDto> getAllFlights() {
        return flightRepository.findAll().stream().map(flight -> {
            FlightDto dto = new FlightDto();
            dto.setId(flight.getId());
            dto.setFlightNumber(flight.getFlightNumber());
            dto.setDepartureAirportCode(flight.getRoute().getDepartureAirport().getCode());
            dto.setArrivalAirportCode(flight.getRoute().getArrivalAirport().getCode());
            dto.setDepartureTime(flight.getDepartureTime());
            dto.setBasePrice(flight.getBasePrice());
            if (flight.getAircraft() != null) {
                dto.setAircraftModel(flight.getAircraft().getModel());
            }
            return dto;
        }).collect(Collectors.toList());
    }

    @Override
    public FlightDto createFlight(CreateFlightRequest request) {
        Route route = routeRepository.findByDepartureAirportCodeAndArrivalAirportCode(
                request.getDepartureAirportCode(), request.getArrivalAirportCode())
                .orElseGet(() -> {
                    Route newRoute = new Route();
                    newRoute.setDepartureAirport(airportRepository.findById(request.getDepartureAirportCode()).orElseThrow());
                    newRoute.setArrivalAirport(airportRepository.findById(request.getArrivalAirportCode()).orElseThrow());
                    return routeRepository.save(newRoute);
                });

        Flight flight = new Flight();
        flight.setFlightNumber(request.getFlightNumber());
        flight.setRoute(route);
        flight.setAircraft(aircraftRepository.findById(request.getAircraftId()).orElseThrow());
        flight.setDepartureTime(request.getDepartureTime());
        flight.setBasePrice(request.getBasePrice());

        Flight saved = flightRepository.save(flight);
        
        FlightDto dto = new FlightDto();
        dto.setId(saved.getId());
        dto.setFlightNumber(saved.getFlightNumber());
        dto.setDepartureAirportCode(saved.getRoute().getDepartureAirport().getCode());
        dto.setArrivalAirportCode(saved.getRoute().getArrivalAirport().getCode());
        dto.setDepartureTime(saved.getDepartureTime());
        dto.setBasePrice(saved.getBasePrice());
        dto.setAircraftModel(saved.getAircraft().getModel());
        dto.setAircraftModel(saved.getAircraft().getModel());
        return dto;
    }

    @Override
    public FlightDto getFlightById(Long id) {
        Flight flight = flightRepository.findById(id).orElseThrow();
        FlightDto dto = new FlightDto();
        dto.setId(flight.getId());
        dto.setFlightNumber(flight.getFlightNumber());
        dto.setDepartureAirportCode(flight.getRoute().getDepartureAirport().getCode());
        dto.setArrivalAirportCode(flight.getRoute().getArrivalAirport().getCode());
        dto.setDepartureTime(flight.getDepartureTime());
        dto.setBasePrice(flight.getBasePrice());
        if (flight.getAircraft() != null) {
            dto.setAircraftModel(flight.getAircraft().getModel());
        }
        return dto;
    }
}
