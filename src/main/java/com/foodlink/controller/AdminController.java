package com.foodlink.controller;

import com.foodlink.dto.DonationDto;
import com.foodlink.model.User;
import com.foodlink.service.DonationService;
import com.foodlink.service.UserService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@Tag(name = "Admin")
public class AdminController {

    private final UserService userService;
    private final DonationService donationService;

    @GetMapping("/users")
    public ResponseEntity<List<User>> allUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/donations")
    public ResponseEntity<List<DonationDto>> allDonations() {
        return ResponseEntity.ok(donationService.getAllDonations());
    }
}

