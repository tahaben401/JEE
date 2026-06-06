package com.ensam.bibliotheque.service.impl;

import com.ensam.bibliotheque.dto.request.*;
import com.ensam.bibliotheque.dto.response.AuthResponse;
import com.ensam.bibliotheque.entity.*;
import com.ensam.bibliotheque.exception.BadRequestException;
import com.ensam.bibliotheque.repository.*;
import com.ensam.bibliotheque.security.JwtUtil;
import com.ensam.bibliotheque.service.AuthService;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AuthServiceImpl implements AuthService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public AuthServiceImpl(UserRepository userRepository, RoleRepository roleRepository, PasswordEncoder passwordEncoder,
                           AuthenticationManager authenticationManager, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
    }

    @Override
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new BadRequestException("Email already exists");
        }
        if (userRepository.existsByUsername(request.username())) {
            throw new BadRequestException("Username already exists");
        }
        Role userRole = roleRepository.findByName(Role.RoleName.ROLE_USER)
                .orElseThrow(() -> new BadRequestException("ROLE_USER is missing"));
        User user = new User();
        user.setUsername(request.username());
        user.setEmail(request.email());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setRoles(Set.of(userRole));
        user = userRepository.save(user);
        return buildResponse(user, new org.springframework.security.core.userdetails.User(user.getEmail(), user.getPassword(), authorities(user)));
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.email(), request.password()));
        User user = userRepository.findByEmail(request.email()).orElseThrow(() -> new BadRequestException("Invalid credentials"));
        return buildResponse(user, new org.springframework.security.core.userdetails.User(user.getEmail(), user.getPassword(), authorities(user)));
    }

    @Override
    public AuthResponse refresh(String refreshToken) {
        String email = jwtUtil.extractEmail(refreshToken);
        User user = userRepository.findByEmail(email).orElseThrow(() -> new BadRequestException("Invalid refresh token"));
        UserDetails details = new org.springframework.security.core.userdetails.User(user.getEmail(), user.getPassword(), authorities(user));
        if (!jwtUtil.isTokenValid(refreshToken, details)) {
            throw new BadRequestException("Invalid refresh token");
        }
        return buildResponse(user, details);
    }

    private AuthResponse buildResponse(User user, UserDetails details) {
        Set<String> roles = user.getRoles().stream().map(role -> role.getName().name()).collect(Collectors.toSet());
        return new AuthResponse(jwtUtil.generateAccessToken(details), jwtUtil.generateRefreshToken(details), "Bearer", user.getId(), user.getEmail(), roles);
    }

    private Set<org.springframework.security.core.authority.SimpleGrantedAuthority> authorities(User user) {
        return user.getRoles().stream()
                .map(role -> new org.springframework.security.core.authority.SimpleGrantedAuthority(role.getName().name()))
                .collect(Collectors.toSet());
    }
}
