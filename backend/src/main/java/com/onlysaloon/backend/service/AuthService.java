package com.onlysaloon.backend.service;

import com.onlysaloon.backend.dto.RegisterRequest;
import com.onlysaloon.backend.dto.UserResponse;
import com.onlysaloon.backend.entity.AppUser;
import com.onlysaloon.backend.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.dao.DataIntegrityViolationException;

import java.util.Locale;
import java.nio.charset.StandardCharsets;

@Service
public class AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponse register(RegisterRequest request) {

        if (request == null ||
                request.fullName() == null ||
                request.fullName().isBlank() ||
                request.fullName().length() > 255 ||
                request.email() == null ||
                request.email().length() > 254 ||
                !request.email().matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$") ||
                request.password() == null ||
                request.password().length() < 12 ||
                request.password().getBytes(StandardCharsets.UTF_8).length > 72) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid registration details"
            );
        }

        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(email)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email is already registered"
            );
        }

        String hashedPassword =
                passwordEncoder.encode(request.password());

        AppUser user = new AppUser(
                request.fullName().trim(),
                email,
                hashedPassword
        );

        AppUser savedUser;

        try {

            savedUser = userRepository.saveAndFlush(user);

        } catch (DataIntegrityViolationException exception) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Could not register this email"
            );
        }

        return new UserResponse(
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getRole()
        );
    }

    public UserResponse getCurrentUser(String email) {

        AppUser user = userRepository.findByEmail(email)

                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole()
        );
    }
}