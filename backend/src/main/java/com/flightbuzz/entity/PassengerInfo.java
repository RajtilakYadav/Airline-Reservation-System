package com.flightbuzz.entity;

import org.springframework.data.mongodb.core.mapping.Field;

public class PassengerInfo {
    @Field("name")
    private String name;

    @Field("email")
    private String email;

    @Field("phone")
    private String phone;

    @Field("passport")
    private String passport;

    public PassengerInfo() {}

    public PassengerInfo(String name, String email, String phone, String passport) {
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.passport = passport;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getPassport() { return passport; }
    public void setPassport(String passport) { this.passport = passport; }
}


