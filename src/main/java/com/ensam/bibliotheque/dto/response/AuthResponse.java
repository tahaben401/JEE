package com.ensam.bibliotheque.dto.response;

import java.util.Set;

public record AuthResponse(String accessToken, String refreshToken, String tokenType, Long userId, String email, Set<String> roles) {}
