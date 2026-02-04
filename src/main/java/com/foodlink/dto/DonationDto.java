package com.foodlink.dto;

import com.foodlink.model.Donation;
import com.foodlink.model.DonationStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class DonationDto {
    private Long id;
    private String foodName;
    private String quantity;
    private LocalDateTime expiryTime;
    private String pickupAddressLine;
    private String pickupCity;
    private String pickupState;
    private String pickupPincode;
    private boolean veg;
    private String notes;
    private DonationStatus status;
    private String donorName;
    private LocalDateTime createdAt;

    public static DonationDto fromEntity(Donation donation) {
        DonationDto dto = new DonationDto();
        dto.setId(donation.getId());
        dto.setFoodName(donation.getFoodName());
        dto.setQuantity(donation.getQuantity());
        dto.setExpiryTime(donation.getExpiryTime());
        dto.setPickupAddressLine(donation.getPickupAddressLine());
        dto.setPickupCity(donation.getPickupCity());
        dto.setPickupState(donation.getPickupState());
        dto.setPickupPincode(donation.getPickupPincode());
        dto.setVeg(donation.isVeg());
        dto.setNotes(donation.getNotes());
        dto.setStatus(donation.getStatus());
        dto.setDonorName(donation.getDonor().getName());
        dto.setCreatedAt(donation.getCreatedAt());
        return dto;
    }
}

