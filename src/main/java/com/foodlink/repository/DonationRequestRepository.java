package com.foodlink.repository;

import com.foodlink.model.DonationRequest;
import com.foodlink.model.DonationRequestStatus;
import com.foodlink.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DonationRequestRepository extends JpaRepository<DonationRequest, Long> {

    List<DonationRequest> findByNgoOrderByRequestedAtDesc(User ngo);

    List<DonationRequest> findByStatus(DonationRequestStatus status);
}

