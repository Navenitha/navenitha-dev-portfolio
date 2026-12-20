/**
 * Illustrative code written for this portfolio. Not taken from any
 * company codebase. Valid Java 21 / Spring Boot 3 and React 19 / TypeScript.
 */

export const javaController = `package com.example.demo.announcement;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/announcements")
public class AnnouncementController {

    private final AnnouncementService service;

    public AnnouncementController(AnnouncementService service) {
        this.service = service;
    }

    @GetMapping
    public List<AnnouncementResponse> list() {
        return service.findPublished();
    }

    @GetMapping("/{id}")
    public AnnouncementResponse get(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('EDITOR')")
    public ResponseEntity<AnnouncementResponse> create(
            @Valid @RequestBody CreateAnnouncementRequest request) {
        AnnouncementResponse created = service.create(request);
        return ResponseEntity
                .created(URI.create("/api/v1/announcements/" + created.id()))
                .body(created);
    }
}`;

export const javaService = `package com.example.demo.announcement;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AnnouncementService {

    private final AnnouncementRepository repository;

    public AnnouncementService(AnnouncementRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<AnnouncementResponse> findPublished() {
        return repository.findByPublishedTrueOrderByCreatedAtDesc()
                .stream()
                .map(AnnouncementResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public AnnouncementResponse findById(Long id) {
        return repository.findById(id)
                .map(AnnouncementResponse::from)
                .orElseThrow(() -> new AnnouncementNotFoundException(id));
    }

    @Transactional
    public AnnouncementResponse create(CreateAnnouncementRequest request) {
        Announcement saved = repository.save(
                new Announcement(request.title(), request.body(), request.audience()));
        return AnnouncementResponse.from(saved);
    }
}`;

export const javaRequest = `package com.example.demo.announcement;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

// Validated automatically because the controller parameter is annotated with @Valid.
// A failure becomes 400 Bad Request before the service is called.
public record CreateAnnouncementRequest(
        @NotBlank @Size(max = 120) String title,
        @Size(max = 2000) String body,
        @NotNull Audience audience) {
}`;

export const javaResponse = `package com.example.demo.announcement;

import java.time.Instant;

// Response DTO: the API never exposes the JPA entity directly.
public record AnnouncementResponse(
        Long id,
        String title,
        String body,
        Audience audience,
        Instant createdAt) {

    static AnnouncementResponse from(Announcement a) {
        return new AnnouncementResponse(
                a.getId(), a.getTitle(), a.getBody(), a.getAudience(), a.getCreatedAt());
    }
}`;

export const reactComponent = `import { useState, type SubmitEvent } from "react";

type Audience = "ALL" | "STAFF" | "STUDENTS";
const MAX = 60;

export function AnnouncementComposer() {
  const [title, setTitle] = useState("Library opens late on Friday");
  const [audience, setAudience] = useState<Audience>("ALL");
  const [posted, setPosted] = useState<string[]>([]);

  const remaining = MAX - title.length;
  const isValid = title.trim().length > 0 && remaining >= 0;

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValid) return;
    setPosted((prev) => [\`[\${audience}] \${title.trim()}\`, ...prev].slice(0, 3));
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <select value={audience} onChange={(e) => setAudience(e.target.value as Audience)}>
        <option value="ALL">Everyone</option>
        <option value="STAFF">Staff</option>
        <option value="STUDENTS">Students</option>
      </select>
      <p className={remaining < 0 ? "error" : ""}>{remaining} characters left</p>
      <button type="submit" disabled={!isValid}>Post</button>
      <ul>
        {posted.map((p, i) => <li key={i}>{p}</li>)}
      </ul>
    </form>
  );
}`;
