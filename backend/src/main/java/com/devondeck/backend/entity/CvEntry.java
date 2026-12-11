package com.devondeck.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.validation.constraints.*;

@Embeddable
public record CvEntry(
    @NotNull @Pattern(regexp = "work|study|project|certificate") String category,
    @NotBlank @Size(max=180) String title,
    @Size(max=180) String organization,
    @Size(max=120) String location,
    @Pattern(regexp="(?:[0-9]{4}-(?:0[1-9]|1[0-2]))?") String startMonth,
    @Pattern(regexp="(?:[0-9]{4}-(?:0[1-9]|1[0-2]))?") String endMonth,
    @Column(length=3000) @Size(max=3000) String description
) {}
