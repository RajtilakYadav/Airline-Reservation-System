package com.flightbuzz.controller;

import com.flightbuzz.entity.Booking;
import com.flightbuzz.service.AuthService;
import com.flightbuzz.entity.PassengerInfo;
import com.flightbuzz.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private AuthService authService;

    @PostMapping
    public ResponseEntity<?> createBooking(
            @RequestHeader("Authorization") String token,
            @RequestBody Map<String, Object> bookingRequest) {
        try {
            String jwtToken = token.replace("Bearer ", "");
            String userId = authService.getUserFromToken(jwtToken).getId();
            
            String flightId = (String) bookingRequest.get("flightId");
            Integer numberOfSeats = Integer.parseInt(bookingRequest.get("numberOfSeats").toString());
            String travelDateStr = (String) bookingRequest.get("travelDate");
            LocalDateTime travelDate = LocalDateTime.parse(travelDateStr);
            String seatClass = (String) bookingRequest.getOrDefault("seatClass", "ECONOMY");

            // Parse passengers list if provided
            List<PassengerInfo> passengers = null;
            Object passengersObj = bookingRequest.get("passengers");
            if (passengersObj instanceof List<?>) {
                passengers = ((List<?>) passengersObj).stream().map(o -> {
                    if (o instanceof Map<?, ?> m) {
                        @SuppressWarnings("unchecked")
                        Map<String, Object> passengerMap = (Map<String, Object>) m;
                        String name = passengerMap.getOrDefault("name", "").toString();
                        String email = passengerMap.getOrDefault("email", "").toString();
                        String phone = passengerMap.getOrDefault("phone", "").toString();
                        String passport = passengerMap.getOrDefault("passport", "").toString();
                        return new PassengerInfo(name, email, phone, passport);
                    }
                    return null;
                }).filter(p -> p != null).toList();
            }

            Booking booking = bookingService.createBooking(userId, flightId, numberOfSeats, travelDate, seatClass, passengers);
            // Remove password from user object before sending
            if (booking.getUser() != null) {
                booking.getUser().setPassword(null);
            }
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping
    public ResponseEntity<?> getUserBookings(@RequestHeader("Authorization") String token) {
        try {
            String jwtToken = token.replace("Bearer ", "");
            String userId = authService.getUserFromToken(jwtToken).getId();
            List<Booking> bookings = bookingService.getUserBookings(userId);
            System.out.println("Found " + bookings.size() + " bookings for user: " + userId);
            // Remove password from user objects before sending
            bookings.forEach(booking -> {
                if (booking.getUser() != null) {
                    booking.getUser().setPassword(null);
                    System.out.println("Booking ID: " + booking.getBookingId() + ", User: " + booking.getUser().getName());
                }
                if (booking.getFlight() != null) {
                    System.out.println("Flight: " + booking.getFlight().getFlightNumber() + ", Airline: " + booking.getFlight().getAirline());
                }
            });
            return ResponseEntity.ok(bookings);
        } catch (Exception e) {
            System.err.println("Error getting bookings: " + e.getMessage());
            e.printStackTrace();
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getBookingById(@PathVariable String id) {
        Optional<Booking> booking = bookingService.getBookingById(id);
        if (booking.isPresent()) {
            Booking b = booking.get();
            // Remove password from user object before sending
            if (b.getUser() != null) {
                b.getUser().setPassword(null);
            }
            return ResponseEntity.ok(b);
        }
        Map<String, String> response = new HashMap<>();
        response.put("message", "Booking not found");
        return ResponseEntity.badRequest().body(response);
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancelBooking(@PathVariable String id) {
        try {
            Booking booking = bookingService.cancelBooking(id);
            // Remove password from user object before sending
            if (booking.getUser() != null) {
                booking.getUser().setPassword(null);
            }
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
}

