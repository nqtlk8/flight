package com.project.flightbooking.config;

import com.project.flightbooking.entity.Aircraft;
import com.project.flightbooking.entity.Airport;
import com.project.flightbooking.repository.AircraftRepository;
import com.project.flightbooking.repository.AirportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private AirportRepository airportRepository;

    @Autowired
    private AircraftRepository aircraftRepository;

    @Autowired
    private com.project.flightbooking.repository.UserRepository userRepository;

    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @Autowired
    private com.project.flightbooking.repository.RouteRepository routeRepository;

    @Autowired
    private com.project.flightbooking.repository.FlightRepository flightRepository;

    @Override
    public void run(String... args) throws Exception {
        if (airportRepository.count() == 0) {
            Airport a1 = new Airport(); a1.setCode("HAN"); a1.setName("Sân bay Nội Bài");
            Airport a2 = new Airport(); a2.setCode("SGN"); a2.setName("Sân bay Tân Sơn Nhất");
            Airport a3 = new Airport(); a3.setCode("DAD"); a3.setName("Sân bay Đà Nẵng");
            Airport a4 = new Airport(); a4.setCode("CXR"); a4.setName("Sân bay Cam Ranh");
            airportRepository.saveAll(Arrays.asList(a1, a2, a3, a4));
        }

        if (aircraftRepository.count() == 0) {
            Aircraft ac1 = new Aircraft(); ac1.setModel("Airbus A321"); ac1.setTotalSeats(230);
            Aircraft ac2 = new Aircraft(); ac2.setModel("Boeing 787"); ac2.setTotalSeats(300);
            Aircraft ac3 = new Aircraft(); ac3.setModel("Airbus A350"); ac3.setTotalSeats(305);
            aircraftRepository.saveAll(Arrays.asList(ac1, ac2, ac3));
        }

        if (userRepository.count() == 0) {
            com.project.flightbooking.entity.User admin = new com.project.flightbooking.entity.User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("123456"));
            admin.setEmail("admin@skytickets.com");
            admin.setRole(com.project.flightbooking.entity.Role.ADMIN);
            
            com.project.flightbooking.entity.User staff = new com.project.flightbooking.entity.User();
            staff.setUsername("staff");
            staff.setPassword(passwordEncoder.encode("123456"));
            staff.setEmail("staff@skytickets.com");
            staff.setRole(com.project.flightbooking.entity.Role.CS_STAFF);

            userRepository.saveAll(Arrays.asList(admin, staff));
        }

        if (routeRepository.count() == 0) {
            java.util.List<Airport> allAirports = airportRepository.findAll();
            java.util.List<com.project.flightbooking.entity.Route> routesToSave = new java.util.ArrayList<>();
            for(Airport from : allAirports) {
                for(Airport to : allAirports) {
                    if(!from.getCode().equals(to.getCode())) {
                        com.project.flightbooking.entity.Route r = new com.project.flightbooking.entity.Route();
                        r.setDepartureAirport(from);
                        r.setArrivalAirport(to);
                        routesToSave.add(r);
                    }
                }
            }
            routeRepository.saveAll(routesToSave);
            
            if (flightRepository.count() == 0) {
                java.util.Random random = new java.util.Random();
                java.util.List<com.project.flightbooking.entity.Route> allRoutes = routeRepository.findAll();
                java.util.List<Aircraft> allAircrafts = aircraftRepository.findAll();
                java.util.List<com.project.flightbooking.entity.Flight> flightsToSave = new java.util.ArrayList<>();
                
                String[] flightPrefixes = {"VN", "VJ", "QH", "VU"};

                // Create flights for 7 days (today to today + 6)
                for (int dayOffset = 0; dayOffset < 7; dayOffset++) {
                    java.time.LocalDate date = java.time.LocalDate.now().plusDays(dayOffset);
                    
                    // For each route
                    for (com.project.flightbooking.entity.Route rt : allRoutes) {
                        // Generate 3-8 flights per route per day
                        int flightsPerDay = 3 + random.nextInt(6); 
                        for (int i = 0; i < flightsPerDay; i++) {
                            com.project.flightbooking.entity.Flight f = new com.project.flightbooking.entity.Flight();
                            String prefix = flightPrefixes[random.nextInt(flightPrefixes.length)];
                            f.setFlightNumber(prefix + (100 + random.nextInt(900)));
                            f.setRoute(rt);
                            f.setAircraft(allAircrafts.get(random.nextInt(allAircrafts.size())));
                            
                            int hour = 5 + random.nextInt(18); // 5 AM to 22 PM
                            int minute = random.nextBoolean() ? 0 : 30;
                            f.setDepartureTime(date.atTime(hour, minute));
                            
                            // price 800,000 to 3,500,000
                            int priceThousand = 800 + random.nextInt(2700);
                            f.setBasePrice(new java.math.BigDecimal(priceThousand * 1000));
                            
                            flightsToSave.add(f);
                        }
                    }
                }
                flightRepository.saveAll(flightsToSave);
            }
        }
    }
}
