package com.foodlink.repository;

import com.foodlink.model.Donation;
import com.foodlink.model.DonationStatus;
import com.foodlink.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface DonationRepository extends JpaRepository<Donation, Long> {

    List<Donation> findByDonorOrderByCreatedAtDesc(User donor);

    List<Donation> findByStatusAndExpiryTimeAfterOrderByExpiryTimeAsc(DonationStatus status, LocalDateTime now);
}

