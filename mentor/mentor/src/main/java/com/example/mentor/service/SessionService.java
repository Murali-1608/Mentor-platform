package com.example.mentor.service;

import com.example.mentor.entity.Session;
import com.example.mentor.repository.SessionRepository;
import com.example.mentor.dto.SessionRequest;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class SessionService {

    private final SessionRepository sessionRepository;

    public SessionService(SessionRepository sessionRepository) {
        this.sessionRepository = sessionRepository;
    }

    // 🔥 CREATE SESSION
    public Session createSession(SessionRequest request) {

        Session session = new Session();

        session.setMentorId(request.getMentorId());
        session.setStatus("CREATED");
        session.setActive(true);

        LocalDateTime startTime = request.getStartTime() != null
                ? request.getStartTime()
                : LocalDateTime.now();

        int duration = request.getDurationMinutes() > 0
                ? request.getDurationMinutes()
                : 60;

        session.setStartTime(startTime);
        session.setDurationMinutes(duration);
        session.setEndTime(startTime.plusMinutes(duration));

        session.setSessionCode(UUID.randomUUID().toString().substring(0, 6));

        return sessionRepository.save(session);
    }

    // 🔥 JOIN BY SESSION ID
    public Session joinSession(UUID sessionId, UUID studentId) {

        Session session = getSession(sessionId);

        session.setStudentId(studentId);
        session.setStatus("ACTIVE");

        return sessionRepository.save(session);
    }

    // 🔥 JOIN BY CODE (IMPORTANT FIX → STRING)
    public Session joinByCode(String sessionCode, UUID studentId) {

        Session session = sessionRepository.findAll()
                .stream()
                .filter(s -> sessionCode.equals(s.getSessionCode()))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Session not found"));

        session.setStudentId(studentId);
        session.setStatus("ACTIVE");

        return sessionRepository.save(session);
    }

    // 🔥 GET SESSION
    public Session getSession(UUID id) {
        return sessionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Session not found"));
    }

    // 🔥 END SESSION
    public Session endSession(UUID id) {
        Session session = getSession(id);
        session.setStatus("ENDED");
        session.setActive(false);
        return sessionRepository.save(session);
    }

    // 🔥 GET SESSIONS BY MENTOR
    public List<Session> getSessionsByMentor(UUID mentorId) {
        return sessionRepository.findAll()
                .stream()
                .filter(s -> mentorId.equals(s.getMentorId()))
                .toList();
    }

    // 🚀 SAVE CODE (FIXED)
    public void saveCode(UUID sessionId, String code) {

        Session session = getSession(sessionId);

        session.setLastSavedCode(session.getCode());
        session.setCode(code);

        sessionRepository.save(session);
    }

    // 🚀 GET CODE (FIXED)
    public String getCode(UUID sessionId) {
        return getSession(sessionId).getCode();
    }

    // 🚀 VALIDATE SESSION (FIXED)
    public void validateSession(UUID sessionId) {

        Session session = getSession(sessionId);

        if (!session.isActive()) {
            throw new RuntimeException("Session not active");
        }

        if (session.getEndTime() != null &&
                session.getEndTime().isBefore(LocalDateTime.now())) {

            session.setStatus("ENDED");
            session.setActive(false);
            sessionRepository.save(session);

            throw new RuntimeException("Session expired");
        }
    }
}