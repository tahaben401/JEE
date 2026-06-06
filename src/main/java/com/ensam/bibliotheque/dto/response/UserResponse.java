package com.ensam.bibliotheque.dto.response;

import java.time.LocalDateTime;
import java.util.Set;

public record UserResponse(Long id, String username, String email, boolean enabled, Set<String> roles, LocalDateTime createdAt) {}
