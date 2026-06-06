package com.ensam.bibliotheque.security;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class JwtUtilTest {

    private JwtUtil jwtUtil;
    private UserDetails userDetails;

    @BeforeEach
    void setUp() {
        jwtUtil = new JwtUtil();
        ReflectionTestUtils.setField(jwtUtil, "secret", "veryLongSecretKeyForTestingJwtTokens1234567890!");
        ReflectionTestUtils.setField(jwtUtil, "expiration", 1000 * 60 * 15);
        ReflectionTestUtils.setField(jwtUtil, "refreshExpiration", 1000 * 60 * 60 * 24);

        userDetails = new User("test@test.com", "password", List.of());
    }

    @Test
    void generateAndValidateAccessToken() {
        String token = jwtUtil.generateAccessToken(userDetails);
        
        assertThat(token).isNotNull();
        assertThat(jwtUtil.extractEmail(token)).isEqualTo("test@test.com");
        assertThat(jwtUtil.isTokenValid(token, userDetails)).isTrue();
    }

    @Test
    void generateAndValidateRefreshToken() {
        String token = jwtUtil.generateRefreshToken(userDetails);
        
        assertThat(token).isNotNull();
        assertThat(jwtUtil.extractEmail(token)).isEqualTo("test@test.com");
        assertThat(jwtUtil.isTokenValid(token, userDetails)).isTrue();
    }

    @Test
    void isTokenValid_wrongUser_returnsFalse() {
        String token = jwtUtil.generateAccessToken(userDetails);
        UserDetails wrongUser = new User("wrong@test.com", "password", List.of());
        
        assertThat(jwtUtil.isTokenValid(token, wrongUser)).isFalse();
    }
}
