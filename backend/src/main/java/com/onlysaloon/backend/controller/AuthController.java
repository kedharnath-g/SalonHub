package com.onlysaloon.backend.controller;

import com.onlysaloon.backend.dto.RegisterRequest;
import com.onlysaloon.backend.dto.UserResponse;
import com.onlysaloon.backend.service.AuthService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import org.springframework.security.web.csrf.CsrfToken;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse register(
            @RequestBody RegisterRequest request) {

        return authService.register(request);
    }

    @GetMapping("/me")
    public UserResponse getCurrentUser(Principal principal) {

        return authService.getCurrentUser(principal.getName());
    }

    @GetMapping("/csrf")
    public CsrfToken csrf(CsrfToken token) {
        return token;
    }
}