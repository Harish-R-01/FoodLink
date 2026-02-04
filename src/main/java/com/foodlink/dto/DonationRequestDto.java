package com.foodlink.dto;

import com.foodlink.model.DonationRequest;
import com.foodlink.model.DonationRequestStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class DonationRequestDto {
    private Long id;
    private Long donationId;
    private String donationFoodName;
    private DonationRequestStatus status;
    private String ngoName;
    private LocalDateTime requestedAt;

    public static DonationRequestDto fromEntity(DonationRequest request) {
        DonationRequestDto dto = new DonationRequestDto();
        dto.setId(request.getId());
        dto.setDonationId(request.getDonation().getId());
        dto.setDonationFoodName(request.getDonation().getFoodName());
        dto.setStatus(request.getStatus());
        dto.setNgoName(request.getNgo().getName());
        dto.setRequestedAt(request.getRequestedAt());
        return dto;
    }
}

