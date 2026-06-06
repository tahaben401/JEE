package com.ensam.bibliotheque.service;

import com.ensam.bibliotheque.dto.response.UserResponse;

import java.util.List;

public interface UserService {
    List<UserResponse> getAllUsers();
    UserResponse getUserById(Long id);
}
