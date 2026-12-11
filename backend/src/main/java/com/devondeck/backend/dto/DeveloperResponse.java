
package com.devondeck.backend.dto;

import java.util.List;

public record DeveloperResponse(
    Long id,
    String firstName,
    String lastName,
    String email,
    String skills,
    String education,
    String experience,
    String portfolio,
    String biography,
    List<String> featuredLanguages,
    List<String> otherLanguages,
    List<String> frameworks,
    List<String> libraries, String photo
) {}

