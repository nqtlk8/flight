package com.project.flightbooking.dto.request;
import lombok.Data;
import java.util.List;

public class CreateBookingRequest {
    private Long flightId;
    private List<String> passengerNames;

    public Long getFlightId() { return flightId; }
    public void setFlightId(Long flightId) { this.flightId = flightId; }
    public List<String> getPassengerNames() { return passengerNames; }
    public void setPassengerNames(List<String> passengerNames) { this.passengerNames = passengerNames; }
}
