package com.example.mentor.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "sessions")
public class Session {

    @Id
    @GeneratedValue
    private UUID id;

    private UUID mentorId;
    private UUID studentId;

    private String status;
    private String sessionCode;

    private LocalDateTime startTime;
    private LocalDateTime endTime;

    private int durationMinutes;
    private boolean isActive;

    @Column(columnDefinition = "TEXT")
    private String code;

    @Column(columnDefinition = "TEXT")
    private String lastSavedCode;

    @ElementCollection
    private java.util.List<UUID> participants;

    // GETTERS & SETTERS

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getMentorId() { return mentorId; }
    public void setMentorId(UUID mentorId) { this.mentorId = mentorId; }

    public UUID getStudentId() { return studentId; }
    public void setStudentId(UUID studentId) { this.studentId = studentId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getSessionCode() { return sessionCode; }
    public void setSessionCode(String sessionCode) { this.sessionCode = sessionCode; }

    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }

    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }

    public int getDurationMinutes() { return durationMinutes; }
    public void setDurationMinutes(int durationMinutes) { this.durationMinutes = durationMinutes; }

    public boolean isActive() { return isActive; }
    public void setActive(boolean active) { isActive = active; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getLastSavedCode() { return lastSavedCode; }
    public void setLastSavedCode(String lastSavedCode) { this.lastSavedCode = lastSavedCode; }

    public java.util.List<UUID> getParticipants() { return participants; }
    public void setParticipants(java.util.List<UUID> participants) { this.participants = participants; }
}