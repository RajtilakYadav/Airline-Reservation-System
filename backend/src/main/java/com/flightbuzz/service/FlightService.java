package com.flightbuzz.service;

import com.flightbuzz.entity.Flight;
import com.flightbuzz.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class FlightService {

    @Autowired
    private FlightRepository flightRepository;

    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    public Optional<Flight> getFlightById(String id) {
        return flightRepository.findById(id);
    }

    public List<Flight> searchFlights(String source, String destination, LocalDateTime departureDate) {
        if (departureDate != null) {
            return flightRepository.findBySourceAndDestinationAndDepartureTimeAfter(source, destination, departureDate);
        }
        return flightRepository.findBySourceAndDestination(source, destination);
    }

    public Flight addFlight(Flight flight) throws Exception {
        // Check if flight number already exists
        Optional<Flight> existingFlight = flightRepository.findByFlightNumber(flight.getFlightNumber());
        if (existingFlight.isPresent()) {
            throw new Exception("Flight with this flight number already exists");
        }
        
        // Set available seats equal to total seats if not set
        if (flight.getAvailableSeats() == null) {
            flight.setAvailableSeats(flight.getTotalSeats());
        }
        
        return flightRepository.save(flight);
    }

    public Flight updateFlight(Flight flight) {
        return flightRepository.save(flight);
    }
}

