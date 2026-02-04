package com.foodlink.service;

import com.foodlink.dto.DonationRequestDto;
import com.foodlink.model.DonationRequest;
import com.foodlink.model.DonationRequestStatus;
import com.foodlink.model.User;
import com.foodlink.repository.DonationRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DonationRequestService {

    private final DonationRequestRepository donationRequestRepository;

    public List<DonationRequestDto> getNgoRequests(User ngo) {
        return donationRequestRepository.findByNgoOrderByRequestedAtDesc(ngo)
                .stream()
                .map(DonationRequestDto::fromEntity)
                .collect(Collectors.toList());
    }

    public List<DonationRequestDto> getPendingRequests() {
        return donationRequestRepository.findByStatus(DonationRequestStatus.REQUESTED)
                .stream()
                .map(DonationRequestDto::fromEntity)
                .collect(Collectors.toList());
    }
}

