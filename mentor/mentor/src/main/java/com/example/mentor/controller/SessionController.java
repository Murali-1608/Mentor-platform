package com.example.mentor.controller;

import com.example.mentor.dto.SessionRequest;
import com.example.mentor.dto.CodeRequest;
import com.example.mentor.entity.Session;
import com.example.mentor.service.SessionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/session")
@CrossOrigin("*") // 🔥 IMPORTANT for frontend connection
public class SessionController {

    private final SessionService sessionService;

    public SessionController(SessionService sessionService) {
        this.sessionService = sessionService;
    }

    // 🔥 CREATE SESSION
    @PostMapping("/create")
    public Session createSession(@RequestBody SessionRequest request) {
        return sessionService.createSession(request);
    }

    // 🔥 JOIN BY SESSION ID
    @PostMapping("/join")
    public Session joinSession(@RequestBody SessionRequest request) {

        if (request.getSessionId() == null || request.getStudentId() == null) {
            throw new RuntimeException("SessionId and StudentId required");
        }

        return sessionService.joinSession(
                request.getSessionId(),
                request.getStudentId()
        );
    }

    // 🔥 JOIN BY CODE (STRING BASED)
    @PostMapping("/join/code")
    public Session joinByCode(@RequestBody SessionRequest request) {

        if (request.getSessionCode() == null || request.getStudentId() == null) {
            throw new RuntimeException("SessionCode and StudentId required");
        }

        return sessionService.joinByCode(
                request.getSessionCode(),   // ✅ STRING
                request.getStudentId()
        );
    }

    // 🔥 GET SESSION DETAILS
    @GetMapping("/{id}")
    public Session getSession(@PathVariable UUID id) {
        return sessionService.getSession(id);
    }

    // 🔥 END SESSION
    @PostMapping("/end/{id}")
    public Session endSession(@PathVariable UUID id) {
        return sessionService.endSession(id);
    }

    // 🔥 GET ALL SESSIONS BY MENTOR
    @GetMapping("/mentor/{mentorId}")
    public List<Session> getSessionsByMentor(@PathVariable UUID mentorId) {
        return sessionService.getSessionsByMentor(mentorId);
    }

    // 🚀 SAVE CODE
    @PostMapping("/save-code")
    public String saveCode(@RequestBody CodeRequest request) {

        if (request.getSessionId() == null) {
            throw new RuntimeException("SessionId required");
        }

        sessionService.saveCode(request.getSessionId(), request.getCode());
        return "Code saved successfully";
    }

    // 🚀 LOAD CODE
    @GetMapping("/code/{sessionId}")
    public String getCode(@PathVariable UUID sessionId) {
        return sessionService.getCode(sessionId);
    }

    // 🚀 VALIDATE SESSION
    @GetMapping("/validate/{sessionId}")
    public String validateSession(@PathVariable UUID sessionId) {
        sessionService.validateSession(sessionId);
        return "Session is valid";
    }
}