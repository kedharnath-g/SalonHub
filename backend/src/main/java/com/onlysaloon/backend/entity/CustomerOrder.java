package com.onlysaloon.backend.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "customer_orders")
public class CustomerOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private AppUser user;

    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String mobileNumber;

    @Column(nullable = false, length = 1000)
    private String address;

    private String city;

    private String state;

    private String pinCode;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal totalAmount;

    private String paymentMethod;

    private String status;

    private Instant createdAt;

    public CustomerOrder() {
    }

    public CustomerOrder(
            String fullName,
            String mobileNumber,
            String address,
            String city,
            String state,
            String pinCode,
            BigDecimal totalAmount) {

        this.fullName = fullName;
        this.mobileNumber = mobileNumber;
        this.address = address;
        this.city = city;
        this.state = state;
        this.pinCode = pinCode;
        this.totalAmount = totalAmount;
        this.paymentMethod = "COD";
        this.status = "PLACED";
        this.createdAt = Instant.now();
    }

    public void setUser(AppUser user) {
        this.user = user;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public String getAddress() {
        return address;
    }

    public String getCity() {
        return city;
    }

    public String getState() {
        return state;
    }

    public String getPinCode() {
        return pinCode;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public String getStatus() {
        return status;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}