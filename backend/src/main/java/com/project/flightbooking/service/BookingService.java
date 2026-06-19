package com.project.flightbooking.service;
import com.project.flightbooking.dto.request.CreateBookingRequest;
import com.project.flightbooking.dto.response.BookingDto;

import java.util.List;
import com.project.flightbooking.dto.response.TicketDto;

public interface BookingService {
    BookingDto createBooking(CreateBookingRequest request, String username);
    List<TicketDto> getMyTickets(String username);
}
