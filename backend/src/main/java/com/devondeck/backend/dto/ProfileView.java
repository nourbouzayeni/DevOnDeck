package com.devondeck.backend.dto;

import com.devondeck.backend.entity.Developer;
import com.devondeck.backend.entity.WorkExperience;
import java.util.List;

public record ProfileView(Long id, String firstName, String lastName, String biography,
        List<String> featuredLanguages, List<String> otherLanguages, List<String> frameworks,
        List<String> libraries, String skills, String education, String portfolio,
        String experience, WorkExperience workExperience, String photo) {
    public static ProfileView from(Developer profile) {
        var user = profile.getUser();
        return new ProfileView(profile.getId(), user.getFirstName(), user.getLastName(),
                profile.getBiography(), List.copyOf(profile.getFeaturedLanguages()), List.copyOf(profile.getOtherLanguages()),
                List.copyOf(profile.getFrameworks()), List.copyOf(profile.getLibraries()), profile.getSkills(),
                profile.getEducation(), profile.getPortfolio(), profile.getExperience(), profile.getWorkExperience(), profile.getPhoto());
    }
}
