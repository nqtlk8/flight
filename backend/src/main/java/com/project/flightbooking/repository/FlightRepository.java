package com.project.flightbooking.repository;

import com.project.flightbooking.entity.Flight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface FlightRepository extends JpaRepository<Flight, Long> {
    
    @Query("SELECT f FROM Flight f " +
           "WHERE f.route.departureAirport.code = :departureCode " +
           "AND f.route.arrivalAirport.code = :arrivalCode " +
           "AND f.departureTime >= :startDate " +
           "AND f.departureTime < :endDate")
    List<Flight> searchFlights(@Param("departureCode") String departureCode, 
                               @Param("arrivalCode") String arrivalCode, 
                               @Param("startDate") LocalDateTime startDate, 
                               @Param("endDate") LocalDateTime endDate);
}
