package com.edunexus.lms.service;

import com.edunexus.lms.dto.AuthRequest;
import com.edunexus.lms.dto.AuthResponse;
import com.edunexus.lms.dto.RegisterRequest;
import com.edunexus.lms.dto.UserProfileDto;
import com.edunexus.lms.model.User;
import com.edunexus.lms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID; // Simple token generator for mock JWT until real JWT is plugged in

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("ROLE_STUDENT");
        user = userRepository.save(user);

        return new AuthResponse(generateToken(user), mapToProfile(user));
    }

    public AuthResponse login(AuthRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        return new AuthResponse(generateToken(user), mapToProfile(user));
    }

    private String generateToken(User user) {
        // Mock token for now, replace with JWT builder if needed later
        return UUID.randomUUID().toString() + "-" + user.getId();
    }

    private UserProfileDto mapToProfile(User user) {
        return new UserProfileDto(user.getId(), user.getName(), user.getEmail(), user.getRole());
    }
}
