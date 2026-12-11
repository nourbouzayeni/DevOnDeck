package com.devondeck.backend.entity;

import jakarta.persistence.*;

@Entity
public class DeveloperCv {
    @Id private Long id;
    @MapsId @OneToOne(optional = false) @JoinColumn(name = "user_id")
    private User owner;
    @Column(length = 10000) public String summary;
    @Column(length = 10000) public String experience;
    @Column(length = 10000) public String education;
    @Column(length = 10000) public String skills;
    @ElementCollection @OrderColumn(name = "entry_position")
    public java.util.List<CvEntry> entries = new java.util.ArrayList<>();
    public String filename;
    @Column(columnDefinition = "bytea") public byte[] document;

    protected DeveloperCv() {}
    public DeveloperCv(User owner) { this.owner = owner; }
}
