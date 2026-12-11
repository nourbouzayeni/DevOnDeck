
package com.devondeck.backend.controller;

import com.devondeck.backend.dto.DeveloperResponse;
import com.devondeck.backend.entity.Developer;
import com.devondeck.backend.repository.DeveloperRepository;

import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@RestController
@RequestMapping("/api/developers")
@CrossOrigin(origins = "http://localhost:5173")
public class DeveloperController {

    private final DeveloperRepository developerRepository;

    public DeveloperController(DeveloperRepository developerRepository) {
        this.developerRepository = developerRepository;
    }

    // Récupérer tous les profils développeurs depuis PostgreSQL
    @GetMapping
    @Transactional(readOnly = true)
    public List<DeveloperResponse> getAllDevelopers() {

        return developerRepository.findAll()
            .stream()
            .map(this::convertToResponse)
            .toList();
    }

    // Transformer l'entité Developer en DTO
    private DeveloperResponse convertToResponse(Developer developer) {

        return new DeveloperResponse(
            developer.getId(),
            developer.getUser().getFirstName(),
            developer.getUser().getLastName(),
            developer.getUser().getEmail(),
            developer.getSkills(),
            developer.getEducation(),
            developer.getExperience(),
            developer.getPortfolio(),
            developer.getBiography(),
            developer.getFeaturedLanguages(),
            developer.getOtherLanguages(),
            developer.getFrameworks(),
            developer.getLibraries(), developer.getPhoto()
        );
    }
}
