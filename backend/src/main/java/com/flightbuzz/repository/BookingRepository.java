package com.flightbuzz.repository;

import com.flightbuzz.entity.Booking;
import com.flightbuzz.entity.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends MongoRepository<Booking, String> {
    Optional<Booking> findByBookingId(String bookingId);
    List<Booking> findByUser(User user);
    List<Booking> findByUser_Id(String userId);
}

