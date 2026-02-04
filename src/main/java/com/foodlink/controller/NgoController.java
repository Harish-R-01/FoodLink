package com.foodlink.controller;

import com.foodlink.dto.DonationDto;
import com.foodlink.dto.DonationRequestDto;
import com.foodlink.model.DonationRequest;
import com.foodlink.model.User;
import com.foodlink.service.DonationRequestService;
import com.foodlink.service.DonationService;
import com.foodlink.service.UserService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ngo")
@RequiredArgsConstructor
@Tag(name = "NGO")
public class NgoController {

    private final DonationService donationService;
    private final DonationRequestService donationRequestService;
    private final UserService userService;

    @GetMapping("/donations/available")
    public ResponseEntity<List<DonationDto>> availableDonations() {
        return ResponseEntity.ok(donationService.getAvailableDonations());
    }

    @PostMapping("/donations/{donationId}/accept")
    public ResponseEntity<DonationRequestDto> acceptDonation(@PathVariable Long donationId,
                                                             @AuthenticationPrincipal UserDetails userDetails) {
        User ngo = userService.getByEmail(userDetails.getUsername());
        DonationRequest request = donationService.acceptDonation(donationId, ngo);
        return ResponseEntity.ok(DonationRequestDto.fromEntity(request));
    }

    @GetMapping("/requests")
    public ResponseEntity<List<DonationRequestDto>> myRequests(@AuthenticationPrincipal UserDetails userDetails) {
        User ngo = userService.getByEmail(userDetails.getUsername());
        return ResponseEntity.ok(donationRequestService.getNgoRequests(ngo));
    }

    @PostMapping("/requests/{requestId}/complete")
    public ResponseEntity<DonationRequestDto> completeRequest(@PathVariable Long requestId) {
        DonationRequest updated = donationService.markRequestCompleted(requestId);
        return ResponseEntity.ok(DonationRequestDto.fromEntity(updated));
    }
}

