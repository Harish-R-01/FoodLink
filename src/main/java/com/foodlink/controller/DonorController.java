package com.foodlink.controller;

import com.foodlink.dto.DonationDto;
import com.foodlink.model.Donation;
import com.foodlink.model.User;
import com.foodlink.service.DonationService;
import com.foodlink.service.UserService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/donor")
@RequiredArgsConstructor
@Tag(name = "Donor")
public class DonorController {

    private final DonationService donationService;
    private final UserService userService;

    @GetMapping("/donations")
    public ResponseEntity<List<DonationDto>> myDonations(@AuthenticationPrincipal UserDetails userDetails) {
        User donor = userService.getByEmail(userDetails.getUsername());
        return ResponseEntity.ok(donationService.getDonorDonations(donor));
    }

    @PostMapping("/donations")
    public ResponseEntity<DonationDto> createDonation(@AuthenticationPrincipal UserDetails userDetails,
                                                      @Valid @RequestBody CreateDonationRequest request) {
        User donor = userService.getByEmail(userDetails.getUsername());
        Donation donation = new Donation();
        donation.setFoodName(request.getFoodName());
        donation.setQuantity(request.getQuantity());
        donation.setExpiryTime(request.getExpiryTime());
        donation.setPickupAddressLine(request.getPickupAddressLine());
        donation.setPickupCity(request.getPickupCity());
        donation.setPickupState(request.getPickupState());
        donation.setPickupPincode(request.getPickupPincode());
        donation.setVeg(request.isVeg());
        donation.setNotes(request.getNotes());
        return ResponseEntity.ok(donationService.createDonation(donation, donor));
    }

    @Data
    public static class CreateDonationRequest {
        private String foodName;
        private String quantity;
        private LocalDateTime expiryTime;
        private String pickupAddressLine;
        private String pickupCity;
        private String pickupState;
        private String pickupPincode;
        private boolean veg;
        private String notes;
    }
}

