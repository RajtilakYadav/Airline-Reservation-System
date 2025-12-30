package com.flightbuzz.controller;

import com.flightbuzz.entity.Booking;
import com.flightbuzz.entity.User;
import com.flightbuzz.repository.BookingRepository;
import com.flightbuzz.repository.FlightRepository;
import com.flightbuzz.repository.UserRepository;
import com.flightbuzz.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FlightRepository flightRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private AuthService authService;

    private boolean isAdmin(String token) throws Exception {
        User user = authService.getUserFromToken(token.replace("Bearer ", ""));
        return "ADMIN".equals(user.getRole());
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStats(@RequestHeader("Authorization") String token) {
        try {
            if (!isAdmin(token)) {
                Map<String, String> response = new HashMap<>();
                response.put("message", "Access denied");
                return ResponseEntity.status(403).body(response);
            }

            long totalUsers = userRepository.count();
            long totalFlights = flightRepository.count();
            long totalBookings = bookingRepository.count();

            // Calculate revenue
            List<Booking> allBookings = bookingRepository.findAll();
            double totalRevenue = allBookings.stream()
                    .filter(b -> "CONFIRMED".equals(b.getStatus()) && "PAID".equals(b.getPaymentStatus()))
                    .mapToDouble(Booking::getTotalAmount)
                    .sum();

            Map<String, Object> stats = new HashMap<>();
            stats.put("totalUsers", totalUsers);
            stats.put("totalFlights", totalFlights);
            stats.put("totalBookings", totalBookings);
            stats.put("totalRevenue", totalRevenue);

            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers(@RequestHeader("Authorization") String token) {
        try {
            if (!isAdmin(token)) {
                Map<String, String> response = new HashMap<>();
                response.put("message", "Access denied");
                return ResponseEntity.status(403).body(response);
            }

            List<User> users = userRepository.findAll();
            // Remove passwords from response
            users.forEach(user -> user.setPassword(null));
            return ResponseEntity.ok(users);
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<?> updateUserRole(
            @RequestHeader("Authorization") String token,
            @PathVariable String id,
            @RequestBody Map<String, String> roleRequest) {
        try {
            if (!isAdmin(token)) {
                Map<String, String> response = new HashMap<>();
                response.put("message", "Access denied");
                return ResponseEntity.status(403).body(response);
            }

            User user = userRepository.findById(id).orElseThrow(() -> new Exception("User not found"));
            String newRole = roleRequest.get("role");
            if (newRole != null && (newRole.equals("USER") || newRole.equals("ADMIN"))) {
                user.setRole(newRole);
                user = userRepository.save(user);
                user.setPassword(null);
                return ResponseEntity.ok(user);
            } else {
                Map<String, String> response = new HashMap<>();
                response.put("message", "Invalid role");
                return ResponseEntity.badRequest().body(response);
            }
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
}

