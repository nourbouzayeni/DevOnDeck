package com.devondeck.backend.controller;

import com.devondeck.backend.entity.DeveloperActivity.Kind;
import com.devondeck.backend.entity.DeveloperCv;
import com.devondeck.backend.repository.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Size;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.Principal;
import java.util.List;
import org.springframework.http.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/workspace")
@Transactional(readOnly = true)
public class DeveloperWorkspaceController {
    private final DeveloperCvRepository cvs;
    private final UserRepository users;
    private final DeveloperActivityRepository activities;

    public DeveloperWorkspaceController(DeveloperCvRepository cvs, UserRepository users, DeveloperActivityRepository activities) {
        this.cvs = cvs;
        this.users = users;
        this.activities = activities;
    }

    public record Activity(long id, Kind kind, String title, String detail) {}
    public record Overview(long profileViews, List<Activity> entries) {}
    public record CvText(@Size(max=10000) String summary, @Size(max=10000) String experience,
                         @Size(max=10000) String education, @Size(max=10000) String skills) {}
    public record CvView(CvText fields, String filename) {}

    @GetMapping
    public Overview overview(Principal principal) {
        long id = Long.parseLong(principal.getName());
        return new Overview(activities.countByOwnerIdAndKind(id, Kind.PROFILE_VIEW),
            activities.findByOwnerIdAndKindNotOrderByIdDesc(id, Kind.PROFILE_VIEW).stream()
                .map(a -> new Activity(a.getId(), a.getKind(), a.getTitle(), a.getDetail())).toList());
    }

    private CvView view(DeveloperCv cv) {
        return new CvView(new CvText(cv.summary, cv.experience, cv.education, cv.skills), cv.filename);
    }

    @GetMapping("/cv")
    public CvView cv(Principal principal) {
        return cvs.findById(Long.parseLong(principal.getName())).map(this::view)
                .orElseGet(() -> new CvView(new CvText("", "", "", ""), null));
    }

    private DeveloperCv editable(Principal principal) {
        long id = Long.parseLong(principal.getName());
        var owner = users.findLockedById(id).orElseThrow();
        return cvs.findById(id).orElseGet(() -> new DeveloperCv(owner));
    }

    @PutMapping("/cv") @Transactional
    public CvView save(Principal principal, @Valid @RequestBody CvText fields) {
        var cv = editable(principal);
        cv.summary = fields.summary();
        cv.experience = fields.experience();
        cv.education = fields.education();
        cv.skills = fields.skills();
        return view(cvs.save(cv));
    }

    @PutMapping(value = "/cv/file", consumes = MediaType.MULTIPART_FORM_DATA_VALUE) @Transactional
    public CvView upload(Principal principal, @RequestParam("file") MultipartFile file) throws IOException {
        if (file.getSize() > 5 * 1024 * 1024) throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE);
        byte[] data = file.getBytes();
        if (data.length < 5 || !new String(data, 0, 5, StandardCharsets.US_ASCII).equals("%PDF-"))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Choose a PDF file.");
        var cv = editable(principal);
        String name = file.getOriginalFilename();
        if (name == null || name.isBlank()) name = "resume.pdf";
        name = name.replace('\\', '/');
        name = name.substring(name.lastIndexOf('/') + 1).replaceAll("[\\p{Cntrl}]", "");
        cv.filename = name.isBlank() ? "resume.pdf" : name.substring(0, Math.min(name.length(), 255));
        cv.document = data;
        return view(cvs.save(cv));
    }

    @GetMapping("/cv/file")
    public ResponseEntity<byte[]> download(Principal principal) {
        var cv = cvs.findById(Long.parseLong(principal.getName())).filter(c -> c.document != null)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        return ResponseEntity.ok().contentType(MediaType.APPLICATION_PDF).cacheControl(CacheControl.noStore())
                .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.attachment()
                        .filename(cv.filename, StandardCharsets.UTF_8).build().toString()).body(cv.document);
    }
}
