package com.example.mentor.config;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;
import java.util.Base64;
import java.util.Date;

public class JwtUtil {

    private final String SECRET = "MySuperSecretKeyMySuperSecretKey123456"; // ≥32 chars
    private final SecretKey SECRET_KEY =
            Keys.hmacShaKeyFor(Base64.getEncoder().encode(SECRET.getBytes()));

    private final long EXPIRATION_TIME = 1000 * 60 * 60 * 24;

    // ✅ Generate Token
    public String generateToken(String email) {
        return Jwts.builder()
                .setSubject(email) // ✅ FIX
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(SECRET_KEY, SignatureAlgorithm.HS256)
                .compact();
    }

    // ✅ Extract Email
    public String extractEmail(String token) {
        return extractClaims(token).getSubject();
    }

    // ✅ Extract Claims
    private Claims extractClaims(String token) {
        return Jwts.parserBuilder() // ✅ FIX
                .setSigningKey(SECRET_KEY) // ✅ FIX
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    // ✅ Validate Token
    public boolean validateToken(String token) {
        try {
            extractClaims(token);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}