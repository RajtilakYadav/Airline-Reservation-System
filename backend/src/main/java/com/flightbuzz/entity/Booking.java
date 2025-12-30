package com.flightbuzz.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import org.springframework.data.mongodb.core.index.Indexed;
import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "bookings")
public class Booking {
    @Id
    private String id;
    
    @Indexed(unique = true)
    @Field("bookingId")
    private String bookingId;
    
    @Field("user")
    private User user;
    
    @Field("flight")
    private Flight flight;
    
    @Field("bookingDate")
    private LocalDateTime bookingDate;
    
    @Field("travelDate")
    private LocalDateTime travelDate;
    
    @Field("numberOfSeats")
    private Integer numberOfSeats;
    
    @Field("totalAmount")
    private Double totalAmount;
    
    @Field("status")
    private String status = "CONFIRMED"; // CONFIRMED, CANCELLED, PENDING
    
    @Field("seatClass")
    private String seatClass = "ECONOMY"; // ECONOMY, BUSINESS, FIRST
    
    @Field("paymentStatus")
    private String paymentStatus = "PAID"; // PAID, PENDING, FAILED

    @Field("passengers")
    private List<PassengerInfo> passengers;

    // Constructors
    public Booking() {}

    public Booking(String bookingId, User user, Flight flight, LocalDateTime travelDate, 
                   Integer numberOfSeats, Double totalAmount, String seatClass, List<PassengerInfo> passengers) {
        this.bookingId = bookingId;
        this.user = user;
        this.flight = flight;
        this.bookingDate = LocalDateTime.now();
        this.travelDate = travelDate;
        this.numberOfSeats = numberOfSeats;
        this.totalAmount = totalAmount;
        this.seatClass = seatClass;
        this.passengers = passengers;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getBookingId() { return bookingId; }
    public void setBookingId(String bookingId) { this.bookingId = bookingId; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Flight getFlight() { return flight; }
    public void setFlight(Flight flight) { this.flight = flight; }

    public LocalDateTime getBookingDate() { return bookingDate; }
    public void setBookingDate(LocalDateTime bookingDate) { this.bookingDate = bookingDate; }

    public LocalDateTime getTravelDate() { return travelDate; }
    public void setTravelDate(LocalDateTime travelDate) { this.travelDate = travelDate; }

    public Integer getNumberOfSeats() { return numberOfSeats; }
    public void setNumberOfSeats(Integer numberOfSeats) { this.numberOfSeats = numberOfSeats; }

    public Double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(Double totalAmount) { this.totalAmount = totalAmount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getSeatClass() { return seatClass; }
    public void setSeatClass(String seatClass) { this.seatClass = seatClass; }

    public String getPaymentStatus() { return paymentStatus; }
    public void setPaymentStatus(String paymentStatus) { this.paymentStatus = paymentStatus; }

    public List<PassengerInfo> getPassengers() { return passengers; }
    public void setPassengers(List<PassengerInfo> passengers) { this.passengers = passengers; }

    // Business Methods
    public void cancelBooking() {
        this.status = "CANCELLED";
    }

    public void confirmBooking() {
        this.status = "CONFIRMED";
    }

    public void markAsPaid() {
        this.paymentStatus = "PAID";
    }

    public boolean isConfirmed() {
        return "CONFIRMED".equals(status);
    }

    public boolean isCancelled() {
        return "CANCELLED".equals(status);
    }

    public boolean isPaid() {
        return "PAID".equals(paymentStatus);
    }
}
