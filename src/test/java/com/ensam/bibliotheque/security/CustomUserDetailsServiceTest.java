package com.ensam.bibliotheque.security;

import com.ensam.bibliotheque.entity.Role;
import com.ensam.bibliotheque.entity.User;
import com.ensam.bibliotheque.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import java.util.Optional;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CustomUserDetailsServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private CustomUserDetailsService userDetailsService;

    @Test
    void loadUserByUsername_success() {
        User user = new User();
        user.setEmail("test@test.com");
        user.setPassword("password");
        Role role = new Role();
        role.setName(Role.RoleName.ROLE_USER);
        user.setRoles(Set.of(role));

        when(userRepository.findByEmail("test@test.com")).thenReturn(Optional.of(user));

        UserDetails details = userDetailsService.loadUserByUsername("test@test.com");

        assertThat(details.getUsername()).isEqualTo("test@test.com");
        assertThat(details.getAuthorities()).hasSize(1);
    }

    @Test
    void loadUserByUsername_notFound() {
        when(userRepository.findByEmail("notfound@test.com")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> userDetailsService.loadUserByUsername("notfound@test.com"))
                .isInstanceOf(UsernameNotFoundException.class);
    }
}
