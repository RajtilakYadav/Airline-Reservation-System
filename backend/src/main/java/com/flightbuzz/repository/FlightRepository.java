package com.flightbuzz.repository;

import com.flightbuzz.entity.Flight;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface FlightRepository extends MongoRepository<Flight, String> {
    Optional<Flight> findByFlightNumber(String flightNumber);
    List<Flight> findBySourceAndDestination(String source, String destination);
    List<Flight> findBySourceAndDestinationAndDepartureTimeAfter(String source, String destination, LocalDateTime departureTime);
}

