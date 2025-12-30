package com.flightbuzz.service;

import com.flightbuzz.entity.Booking;
import com.flightbuzz.entity.Flight;
import com.flightbuzz.entity.User;
import com.flightbuzz.entity.PassengerInfo;
import com.flightbuzz.repository.BookingRepository;
import com.flightbuzz.repository.FlightRepository;
import com.flightbuzz.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private FlightRepository flightRepository;

    @Autowired
    private UserRepository userRepository;

    public Booking createBooking(String userId, String flightId, Integer numberOfSeats, 
                                 LocalDateTime travelDate, String seatClass, List<PassengerInfo> passengers) throws Exception {
        // Get user
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            throw new Exception("User not found");
        }
        User user = userOpt.get();
        // Create a fresh user object to ensure all fields are populated
        User userForBooking = new User();
        userForBooking.setId(user.getId());
        userForBooking.setName(user.getName());
        userForBooking.setEmail(user.getEmail());
        userForBooking.setPhone(user.getPhone());
        userForBooking.setRole(user.getRole());

        // Get flight
        Optional<Flight> flightOpt = flightRepository.findById(flightId);
        if (flightOpt.isEmpty()) {
            throw new Exception("Flight not found");
        }
        Flight flight = flightOpt.get();
        // Create a fresh flight object to ensure all fields are populated
        Flight flightForBooking = new Flight();
        flightForBooking.setId(flight.getId());
        flightForBooking.setFlightNumber(flight.getFlightNumber());
        flightForBooking.setSource(flight.getSource());
        flightForBooking.setDestination(flight.getDestination());
        flightForBooking.setDepartureTime(flight.getDepartureTime());
        flightForBooking.setArrivalTime(flight.getArrivalTime());
        flightForBooking.setTotalSeats(flight.getTotalSeats());
        flightForBooking.setAvailableSeats(flight.getAvailableSeats());
        flightForBooking.setPrice(flight.getPrice());
        flightForBooking.setAirline(flight.getAirline());

        // Check availability
        if (flight.getAvailableSeats() < numberOfSeats) {
            throw new Exception("Not enough seats available");
        }

        // Calculate total amount based on seat class
        Double basePrice = flight.getPrice();
        Double multiplier = 1.0;
        if ("BUSINESS".equals(seatClass)) {
            multiplier = 2.0;
        } else if ("FIRST".equals(seatClass)) {
            multiplier = 3.0;
        }
        Double totalAmount = basePrice * numberOfSeats * multiplier;

        // Create booking with fresh user and flight objects
        String bookingId = "BK" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        Booking booking = new Booking(bookingId, userForBooking, flightForBooking, travelDate, numberOfSeats, totalAmount, seatClass, passengers);
        booking.setStatus("CONFIRMED");
        booking.setPaymentStatus("PAID");

        // Update flight seats
        flight.setAvailableSeats(flight.getAvailableSeats() - numberOfSeats);
        flightRepository.save(flight);

        // Save booking
        return bookingRepository.save(booking);
    }

    public List<Booking> getUserBookings(String userId) {
        // Use userId directly to query bookings
        List<Booking> bookings = bookingRepository.findByUser_Id(userId);
        System.out.println("Querying bookings for userId: " + userId);
        System.out.println("Found " + bookings.size() + " bookings");
        return bookings;
    }

    public Optional<Booking> getBookingById(String id) {
        return bookingRepository.findById(id);
    }

    public Booking cancelBooking(String bookingId) throws Exception {
        Optional<Booking> bookingOpt = bookingRepository.findByBookingId(bookingId);
        if (bookingOpt.isEmpty()) {
            throw new Exception("Booking not found");
        }

        Booking booking = bookingOpt.get();
        if (booking.isCancelled()) {
            throw new Exception("Booking is already cancelled");
        }

        // Cancel booking
        booking.cancelBooking();
        
        // Restore flight seats
        Flight flight = booking.getFlight();
        flight.setAvailableSeats(flight.getAvailableSeats() + booking.getNumberOfSeats());
        flightRepository.save(flight);

        return bookingRepository.save(booking);
    }
}

