package com.flightbuzz.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import org.springframework.data.mongodb.core.index.Indexed;
import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "flights")
public class Flight {
    @Id
    private String id;
    
    @Indexed(unique = true)
    @Field("flightNumber")
    private String flightNumber;
    
    @Field("source")
    private String source;
    
    @Field("destination")
    private String destination;
    
    @Field("departureTime")
    private LocalDateTime departureTime;
    
    @Field("arrivalTime")
    private LocalDateTime arrivalTime;
    
    @Field("totalSeats")
    private Integer totalSeats;
    
    @Field("availableSeats")
    private Integer availableSeats;
    
    @Field("price")
    private Double price;
    
    @Field("airline")
    private String airline;
    
    @Field("bookings")
    private List<Booking> bookings;

    // Constructors
    public Flight() {}

    public Flight(String flightNumber, String source, String destination, 
                  LocalDateTime departureTime, LocalDateTime arrivalTime, 
                  Integer totalSeats, Double price, String airline) {
        this.flightNumber = flightNumber;
        this.source = source;
        this.destination = destination;
        this.departureTime = departureTime;
        this.arrivalTime = arrivalTime;
        this.totalSeats = totalSeats;
        this.availableSeats = totalSeats;
        this.price = price;
        this.airline = airline;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getFlightNumber() { return flightNumber; }
    public void setFlightNumber(String flightNumber) { this.flightNumber = flightNumber; }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public LocalDateTime getDepartureTime() { return departureTime; }
    public void setDepartureTime(LocalDateTime departureTime) { this.departureTime = departureTime; }

    public LocalDateTime getArrivalTime() { return arrivalTime; }
    public void setArrivalTime(LocalDateTime arrivalTime) { this.arrivalTime = arrivalTime; }

    public Integer getTotalSeats() { return totalSeats; }
    public void setTotalSeats(Integer totalSeats) { this.totalSeats = totalSeats; }

    public Integer getAvailableSeats() { return availableSeats; }
    public void setAvailableSeats(Integer availableSeats) { this.availableSeats = availableSeats; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public String getAirline() { return airline; }
    public void setAirline(String airline) { this.airline = airline; }

    public List<Booking> getBookings() { return bookings; }
    public void setBookings(List<Booking> bookings) { this.bookings = bookings; }

    // Business Methods
    public boolean bookSeat() {
        if (availableSeats > 0) {
            availableSeats--;
            return true;
        }
        return false;
    }

    public void cancelSeat() {
        if (availableSeats < totalSeats) {
            availableSeats++;
        }
    }

    public boolean isAvailable() {
        return availableSeats > 0;
    }
}
