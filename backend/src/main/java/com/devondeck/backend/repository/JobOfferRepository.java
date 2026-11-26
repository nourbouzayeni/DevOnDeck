package com.devondeck.backend.repository;

import com.devondeck.offers.model.JobOffer;
import com.devondeck.offers.model.OfferStatus;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobOfferRepository extends JpaRepository<JobOffer, Long> {
    List<JobOffer> findByRecruiterIdOrderByCreatedAtDesc(Long recruiterId);
    List<JobOffer> findByStatusOrderByCreatedAtDesc(OfferStatus status);
}
