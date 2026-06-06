package com.ensam.bibliotheque.service;

import com.ensam.bibliotheque.dto.response.UserResponse;
import com.ensam.bibliotheque.entity.Role;
import com.ensam.bibliotheque.entity.User;
import com.ensam.bibliotheque.exception.ResourceNotFoundException;
import com.ensam.bibliotheque.mapper.UserMapper;
import com.ensam.bibliotheque.repository.UserRepository;
import com.ensam.bibliotheque.service.impl.UserServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    private UserServiceImpl userService;

    @BeforeEach
    void setUp() {
        userService = new UserServiceImpl(userRepository, new UserMapper());
    }

    @Test
    void getAllUsers_returnsList() {
        User user = new User();
        user.setId(1L);
        user.setUsername("test");
        Role role = new Role();
        role.setName(Role.RoleName.ROLE_USER);
        user.setRoles(Set.of(role));

        when(userRepository.findAll()).thenReturn(List.of(user));

        List<UserResponse> responses = userService.getAllUsers();

        assertThat(responses).hasSize(1);
        assertThat(responses.get(0).username()).isEqualTo("test");
        assertThat(responses.get(0).roles()).contains("ROLE_USER");
    }

    @Test
    void getUserById_success() {
        User user = new User();
        user.setId(1L);
        user.setUsername("test");
        Role role = new Role();
        role.setName(Role.RoleName.ROLE_USER);
        user.setRoles(Set.of(role));

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        UserResponse response = userService.getUserById(1L);

        assertThat(response.id()).isEqualTo(1L);
        assertThat(response.username()).isEqualTo("test");
    }

    @Test
    void getUserById_notFound() {
        when(userRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> userService.getUserById(99L))
                .isInstanceOf(ResourceNotFoundException.class);
    }
}
