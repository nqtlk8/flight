package com.project.flightbooking.service.impl;
import com.project.flightbooking.dto.request.CreateBookingRequest;
import com.project.flightbooking.dto.response.BookingDto;
import com.project.flightbooking.entity.*;
import com.project.flightbooking.repository.*;
import com.project.flightbooking.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class BookingServiceImpl implements BookingService {

    @Autowired private BookingRepository bookingRepository;
    @Autowired private TicketRepository ticketRepository;
    @Autowired private FlightRepository flightRepository;
    @Autowired private UserRepository userRepository;

    @Override
    public BookingDto createBooking(CreateBookingRequest request, String username) {
        User user = userRepository.findByUsername(username).orElseThrow();
        Flight flight = flightRepository.findById(request.getFlightId()).orElseThrow();
        
        Booking booking = new Booking();
        booking.setUser(user);
        booking.setBookingDate(LocalDateTime.now());
        BigDecimal total = flight.getBasePrice().multiply(new BigDecimal(request.getPassengerNames().size()));
        booking.setTotalAmount(total);
        booking.setBookingReference(UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        
        Booking savedBooking = bookingRepository.save(booking);
        
        for (String pName : request.getPassengerNames()) {
            Ticket t = new Ticket();
            t.setBooking(savedBooking);
            t.setFlight(flight);
            t.setPassengerName(pName);
            t.setTicketStatus("CONFIRMED");
            t.setSeatNumber((int)(Math.random() * 30 + 1) + "" + (char)('A' + Math.random() * 6));
            ticketRepository.save(t);
        }
        
        BookingDto dto = new BookingDto();
        dto.setId(savedBooking.getId());
        dto.setBookingReference(savedBooking.getBookingReference());
        dto.setTotalAmount(savedBooking.getTotalAmount());
        return dto;
    }

    @Override
    public java.util.List<com.project.flightbooking.dto.response.TicketDto> getMyTickets(String username) {
        java.util.List<Ticket> tickets = ticketRepository.findByBooking_User_Username(username);
        java.util.List<com.project.flightbooking.dto.response.TicketDto> dtos = new java.util.ArrayList<>();
        for(Ticket t : tickets) {
            com.project.flightbooking.dto.response.TicketDto dto = new com.project.flightbooking.dto.response.TicketDto();
            dto.setId(t.getId());
            dto.setPassengerName(t.getPassengerName());
            dto.setSeatNumber(t.getSeatNumber());
            dto.setTicketStatus(t.getTicketStatus());
            dto.setBookingReference(t.getBooking().getBookingReference());
            
            Flight f = t.getFlight();
            if (f != null) {
                dto.setFlightNumber(f.getFlightNumber());
                dto.setDepartureTime(f.getDepartureTime());
                if (f.getRoute() != null) {
                    dto.setDepartureAirportCode(f.getRoute().getDepartureAirport().getCode());
                    dto.setArrivalAirportCode(f.getRoute().getArrivalAirport().getCode());
                }
            }
            dtos.add(dto);
        }
        return dtos;
    }
}
