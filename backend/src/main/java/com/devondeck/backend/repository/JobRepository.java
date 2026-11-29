
package com.devondeck.backend.repository;

import com.devondeck.backend.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {

    // Recuperer toutes les offres d'un recruteur
    List<Job> findByRecruiterId(Long recruiterId);

}

