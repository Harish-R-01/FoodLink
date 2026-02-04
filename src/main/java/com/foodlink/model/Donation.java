package com.foodlink.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "donations", indexes = {
        @Index(name = "idx_donations_status", columnList = "status"),
        @Index(name = "idx_donations_expiry", columnList = "expiry_time"),
        @Index(name = "idx_donations_donor", columnList = "donor_id")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Donation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String foodName;

    @Column(nullable = false, length = 100)
    private String quantity;

    @Column(nullable = false)
    private LocalDateTime expiryTime;

    @Column(nullable = false, length = 255)
    private String pickupAddressLine;

    @Column(length = 80)
    private String pickupCity;

    @Column(length = 80)
    private String pickupState;

    @Column(length = 10)
    private String pickupPincode;

    @Column(nullable = false)
    private boolean veg;

    @Column(length = 500)
    private String notes;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private DonationStatus status = DonationStatus.AVAILABLE;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "donor_id", nullable = false)
    private User donor;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(nullable = false)
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    public void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}

