package com.foodlink.service;

import com.foodlink.dto.DonationDto;
import com.foodlink.model.Donation;
import com.foodlink.model.DonationRequest;
import com.foodlink.model.DonationRequestStatus;
import com.foodlink.model.DonationStatus;
import com.foodlink.model.User;
import com.foodlink.repository.DonationRepository;
import com.foodlink.repository.DonationRequestRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DonationService {

    private final DonationRepository donationRepository;
    private final DonationRequestRepository donationRequestRepository;

    @Transactional
    public DonationDto createDonation(Donation donation, User donor) {
        donation.setId(null);
        donation.setStatus(DonationStatus.AVAILABLE);
        donation.setDonor(donor);
        donation.setCreatedAt(LocalDateTime.now());
        donation.setUpdatedAt(LocalDateTime.now());
        Donation saved = donationRepository.save(donation);
        return DonationDto.fromEntity(saved);
    }

    public List<DonationDto> getDonorDonations(User donor) {
        return donationRepository.findByDonorOrderByCreatedAtDesc(donor)
                .stream()
                .map(DonationDto::fromEntity)
                .collect(Collectors.toList());
    }

    public List<DonationDto> getAvailableDonations() {
        return donationRepository
                .findByStatusAndExpiryTimeAfterOrderByExpiryTimeAsc(DonationStatus.AVAILABLE, LocalDateTime.now())
                .stream()
                .map(DonationDto::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public DonationRequest acceptDonation(Long donationId, User ngo) {
        Donation donation = donationRepository.findById(donationId)
                .orElseThrow(() -> new EntityNotFoundException("Donation not found"));

        if (donation.getStatus() != DonationStatus.AVAILABLE) {
            throw new IllegalStateException("Donation is not available");
        }

        donation.setStatus(DonationStatus.ACCEPTED);
        donation.setUpdatedAt(LocalDateTime.now());

        DonationRequest request = new DonationRequest();
        request.setDonation(donation);
        request.setNgo(ngo);
        request.setStatus(DonationRequestStatus.ACCEPTED);

        donationRepository.save(donation);
        return donationRequestRepository.save(request);
    }

    @Transactional
    public DonationRequest markRequestCompleted(Long requestId) {
        DonationRequest request = donationRequestRepository.findById(requestId)
                .orElseThrow(() -> new EntityNotFoundException("Request not found"));

        request.setStatus(DonationRequestStatus.COMPLETED);
        Donation donation = request.getDonation();
        donation.setStatus(DonationStatus.COMPLETED);
        donation.setUpdatedAt(LocalDateTime.now());

        donationRepository.save(donation);
        return donationRequestRepository.save(request);
    }

    public List<DonationDto> getAllDonations() {
        return donationRepository.findAll()
                .stream()
                .map(DonationDto::fromEntity)
                .collect(Collectors.toList());
    }
}

