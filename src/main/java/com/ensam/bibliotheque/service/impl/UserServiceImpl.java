package com.ensam.bibliotheque.service.impl;

import com.ensam.bibliotheque.dto.response.UserResponse;
import com.ensam.bibliotheque.exception.ResourceNotFoundException;
import com.ensam.bibliotheque.mapper.UserMapper;
import com.ensam.bibliotheque.repository.UserRepository;
import com.ensam.bibliotheque.service.UserService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final UserMapper mapper;

    public UserServiceImpl(UserRepository userRepository, UserMapper mapper) {
        this.userRepository = userRepository;
        this.mapper = mapper;
    }

    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream().map(mapper::toResponse).toList();
    }

    public UserResponse getUserById(Long id) {
        return userRepository.findById(id).map(mapper::toResponse).orElseThrow(() -> new ResourceNotFoundException("User not found: " + id));
    }
}
