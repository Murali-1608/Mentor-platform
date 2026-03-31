package com.example.mentor.entity;

import java.util.UUID;

public class CodeUpdate {

    private String code;
    private UUID sessionId;

    // Getter for code
    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    // 🔥 REQUIRED (THIS FIXES YOUR ERROR)
    public UUID getSessionId() {
        return sessionId;
    }

    public void setSessionId(UUID sessionId) {
        this.sessionId = sessionId;
    }
}