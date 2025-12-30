package com.flightbuzz.controller;

import com.flightbuzz.entity.Flight;
import com.flightbuzz.entity.User;
import com.flightbuzz.service.AuthService;
import com.flightbuzz.service.FlightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/flights")
@CrossOrigin(origins = "http://localhost:3000")
public class FlightController {

    @Autowired
    private FlightService flightService;

    @Autowired
    private AuthService authService;

    private boolean isAdmin(String token) throws Exception {
        User user = authService.getUserFromToken(token.replace("Bearer ", ""));
        return "ADMIN".equals(user.getRole());
    }

    @GetMapping
    public ResponseEntity<List<Flight>> getAllFlights() {
        return ResponseEntity.ok(flightService.getAllFlights());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getFlightById(@PathVariable String id) {
        Optional<Flight> flight = flightService.getFlightById(id);
        if (flight.isPresent()) {
            return ResponseEntity.ok(flight.get());
        }
        Map<String, String> response = new HashMap<>();
        response.put("message", "Flight not found");
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/search")
    public ResponseEntity<List<Flight>> searchFlights(
            @RequestParam(required = false) String source,
            @RequestParam(required = false) String destination,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime departureDate) {
        if (source == null || destination == null) {
            // If no search params, return all flights
            return ResponseEntity.ok(flightService.getAllFlights());
        }
        List<Flight> flights = flightService.searchFlights(source, destination, departureDate);
        return ResponseEntity.ok(flights);
    }

    @PostMapping
    public ResponseEntity<?> addFlight(@RequestHeader("Authorization") String token, @RequestBody Map<String, Object> flightData) {
        try {
            if (!isAdmin(token)) {
                Map<String, String> response = new HashMap<>();
                response.put("message", "Access denied. Only admins can add flights.");
                return ResponseEntity.status(403).body(response);
            }

            // Parse the flight data from JSON
            Flight flight = new Flight();
            flight.setFlightNumber((String) flightData.get("flightNumber"));
            flight.setAirline((String) flightData.get("airline"));
            flight.setSource((String) flightData.get("source"));
            flight.setDestination((String) flightData.get("destination"));
            
            // Parse departure time - handle ISO 8601 format
            String departureTimeStr = (String) flightData.get("departureTime");
            if (departureTimeStr != null && !departureTimeStr.isEmpty()) {
                try {
                    // Remove 'Z' and milliseconds if present
                    String cleanStr = departureTimeStr.replace("Z", "");
                    // Remove milliseconds part if present (e.g., ".123")
                    if (cleanStr.contains(".")) {
                        cleanStr = cleanStr.substring(0, cleanStr.indexOf("."));
                    }
                    // Handle format like "2024-11-01T10:30:00"
                    if (cleanStr.contains("T")) {
                        flight.setDepartureTime(LocalDateTime.parse(cleanStr));
                    } else {
                        throw new Exception("Invalid departure time format");
                    }
                } catch (Exception e) {
                    throw new Exception("Invalid departure time format: " + departureTimeStr + ". Error: " + e.getMessage());
                }
            } else {
                throw new Exception("Departure time is required");
            }
            
            // Parse arrival time - handle ISO 8601 format
            String arrivalTimeStr = (String) flightData.get("arrivalTime");
            if (arrivalTimeStr != null && !arrivalTimeStr.isEmpty()) {
                try {
                    // Remove 'Z' and milliseconds if present
                    String cleanStr = arrivalTimeStr.replace("Z", "");
                    // Remove milliseconds part if present (e.g., ".123")
                    if (cleanStr.contains(".")) {
                        cleanStr = cleanStr.substring(0, cleanStr.indexOf("."));
                    }
                    // Handle format like "2024-11-01T10:30:00"
                    if (cleanStr.contains("T")) {
                        flight.setArrivalTime(LocalDateTime.parse(cleanStr));
                    } else {
                        throw new Exception("Invalid arrival time format");
                    }
                } catch (Exception e) {
                    throw new Exception("Invalid arrival time format: " + arrivalTimeStr + ". Error: " + e.getMessage());
                }
            } else {
                throw new Exception("Arrival time is required");
            }
            
            // Parse price
            Object priceObj = flightData.get("price");
            if (priceObj != null) {
                if (priceObj instanceof Number) {
                    flight.setPrice(((Number) priceObj).doubleValue());
                } else {
                    flight.setPrice(Double.parseDouble(priceObj.toString()));
                }
            }
            
            // Parse total seats
            Object seatsObj = flightData.get("totalSeats");
            if (seatsObj != null) {
                if (seatsObj instanceof Number) {
                    flight.setTotalSeats(((Number) seatsObj).intValue());
                } else {
                    flight.setTotalSeats(Integer.parseInt(seatsObj.toString()));
                }
            }

            Flight newFlight = flightService.addFlight(flight);
            return ResponseEntity.ok(newFlight);
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            e.printStackTrace(); // Log the error for debugging
            return ResponseEntity.badRequest().body(response);
        }
    }
}
