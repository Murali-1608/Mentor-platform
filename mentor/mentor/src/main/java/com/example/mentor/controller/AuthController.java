package com.example.mentor.controller;

import com.example.mentor.config.JwtUtil;
import com.example.mentor.entity.User;
import com.example.mentor.service.UserService;
import com.example.mentor.dto.AuthRequest;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final JwtUtil jwtUtil;

    public AuthController(UserService userService) {
        this.userService = userService;
        this.jwtUtil = new JwtUtil();
    }

    // ✅ REGISTER
    @PostMapping("/register")
    public User register(@RequestBody AuthRequest request) {

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword()); // 🔥 raw (service will encode)
        user.setRole(request.getRole());
        user.setActive(true);

        return userService.registerUser(user);
    }

    // ✅ LOGIN
    @PostMapping("/login")
    public String login(@RequestBody AuthRequest request) {

        User user = userService.login(
                request.getEmail(),
                request.getPassword()
        );

        return jwtUtil.generateToken(user.getEmail());
    }
}