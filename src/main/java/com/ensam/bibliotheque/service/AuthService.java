package com.ensam.bibliotheque.service;

import com.ensam.bibliotheque.dto.request.*;
import com.ensam.bibliotheque.dto.response.AuthResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    AuthResponse refresh(String refreshToken);
}
