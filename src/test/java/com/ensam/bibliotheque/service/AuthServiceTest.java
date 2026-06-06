package com.ensam.bibliotheque.service;

import com.ensam.bibliotheque.dto.request.LoginRequest;
import com.ensam.bibliotheque.dto.request.RegisterRequest;
import com.ensam.bibliotheque.dto.response.AuthResponse;
import com.ensam.bibliotheque.entity.Role;
import com.ensam.bibliotheque.entity.User;
import com.ensam.bibliotheque.exception.BadRequestException;
import com.ensam.bibliotheque.repository.RoleRepository;
import com.ensam.bibliotheque.repository.UserRepository;
import com.ensam.bibliotheque.security.JwtUtil;
import com.ensam.bibliotheque.service.impl.AuthServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private RoleRepository roleRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private JwtUtil jwtUtil;

    @InjectMocks
    private AuthServiceImpl authService;

    @Test
    void register_success() {
        RegisterRequest request = new RegisterRequest("testuser", "test@test.com", "password");
        when(userRepository.existsByEmail(request.email())).thenReturn(false);
        when(userRepository.existsByUsername(request.username())).thenReturn(false);
        
        Role userRole = new Role();
        userRole.setName(Role.RoleName.ROLE_USER);
        when(roleRepository.findByName(Role.RoleName.ROLE_USER)).thenReturn(Optional.of(userRole));
        when(passwordEncoder.encode(request.password())).thenReturn("encoded");
        
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> {
            User user = invocation.getArgument(0);
            user.setId(1L);
            return user;
        });

        when(jwtUtil.generateAccessToken(any())).thenReturn("accessToken");
        when(jwtUtil.generateRefreshToken(any())).thenReturn("refreshToken");

        AuthResponse response = authService.register(request);

        assertThat(response.accessToken()).isEqualTo("accessToken");
        assertThat(response.email()).isEqualTo("test@test.com");
        verify(userRepository).save(any(User.class));
    }

    @Test
    void register_emailExists_throwsBadRequest() {
        RegisterRequest request = new RegisterRequest("testuser", "test@test.com", "password");
        when(userRepository.existsByEmail(request.email())).thenReturn(true);

        assertThatThrownBy(() -> authService.register(request))
                .isInstanceOf(BadRequestException.class)
                .hasMessageContaining("Email already exists");
    }

    @Test
    void login_success() {
        LoginRequest request = new LoginRequest("test@test.com", "password");
        User user = new User();
        user.setId(1L);
        user.setEmail(request.email());
        user.setPassword("encoded");
        Role role = new Role();
        role.setName(Role.RoleName.ROLE_USER);
        user.setRoles(Set.of(role));

        when(authenticationManager.authenticate(any(Authentication.class))).thenReturn(null);
        when(userRepository.findByEmail(request.email())).thenReturn(Optional.of(user));
        when(jwtUtil.generateAccessToken(any())).thenReturn("accessToken");

        AuthResponse response = authService.login(request);

        assertThat(response.accessToken()).isEqualTo("accessToken");
        assertThat(response.email()).isEqualTo(request.email());
    }

    @Test
    void refresh_success() {
        String refreshToken = "refreshToken";
        String email = "test@test.com";
        when(jwtUtil.extractEmail(refreshToken)).thenReturn(email);

        User user = new User();
        user.setId(1L);
        user.setEmail(email);
        user.setPassword("encoded");
        Role role = new Role();
        role.setName(Role.RoleName.ROLE_USER);
        user.setRoles(Set.of(role));

        when(userRepository.findByEmail(email)).thenReturn(Optional.of(user));
        when(jwtUtil.isTokenValid(eq(refreshToken), any())).thenReturn(true);
        when(jwtUtil.generateAccessToken(any())).thenReturn("newAccessToken");

        AuthResponse response = authService.refresh(refreshToken);

        assertThat(response.accessToken()).isEqualTo("newAccessToken");
    }
}
