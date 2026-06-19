package com.project.flightbooking.controller;
import com.project.flightbooking.dto.request.CreateBookingRequest;
import com.project.flightbooking.dto.response.BookingDto;
import com.project.flightbooking.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @PostMapping
    public ResponseEntity<BookingDto> createBooking(@RequestBody CreateBookingRequest request, Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(bookingService.createBooking(request, username));
    }

    @GetMapping("/my-tickets")
    public ResponseEntity<java.util.List<com.project.flightbooking.dto.response.TicketDto>> getMyTickets(Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(bookingService.getMyTickets(username));
    }
}
