package com.example.mentor.repository;

import com.example.mentor.entity.Session;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface SessionRepository extends JpaRepository<Session, UUID> {

    // 🔥 JOIN BY CODE
    Optional<Session> findBySessionCode(String sessionCode);
}