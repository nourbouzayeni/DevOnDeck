package com.devondeck.backend.dto;

import com.devondeck.backend.entity.WorkExperience;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.List;
import java.util.stream.Stream;
import java.util.Locale;

public record ProfileInput(
    @Size(max = 2000) String biography,
    @NotNull @Size(max = 5) List<@NotBlank @Size(max = 80) String> featuredLanguages,
    @NotNull List<@NotBlank @Size(max = 80) String> otherLanguages,
    @NotNull List<@NotBlank @Size(max = 80) String> frameworks,
    @NotNull List<@NotBlank @Size(max = 80) String> libraries,
    @Size(max = 255) String skills, @Size(max = 255) String education,
    @Size(max = 255) String portfolio, @Size(max = 255) String experience, @Valid WorkExperience workExperience,
    @Size(max=100000) @Pattern(regexp="(?:data:image/jpeg;base64,/9j/[A-Za-z0-9+/]*={0,2})?") String photo
) {
    @AssertTrue(message = "Choose each language only once.")
    public boolean isLanguageSelectionUnique() {
        if (featuredLanguages == null || otherLanguages == null) return true;
        return Stream.concat(featuredLanguages.stream(), otherLanguages.stream())
                .filter(java.util.Objects::nonNull).map(value -> value.strip().toLowerCase(Locale.ROOT))
                .distinct().count() == featuredLanguages.size() + otherLanguages.size();
    }
}
