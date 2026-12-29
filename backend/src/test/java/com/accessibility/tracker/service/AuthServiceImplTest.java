package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.AuthDtos.*;
import com.accessibility.tracker.entity.Role;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.enums.RoleName;
import com.accessibility.tracker.exception.DuplicateResourceException;
import com.accessibility.tracker.repository.RoleRepository;
import com.accessibility.tracker.repository.UserRepository;
import com.accessibility.tracker.security.CustomUserDetails;
import com.accessibility.tracker.security.JwtTokenProvider;
import com.accessibility.tracker.service.impl.AuthServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceImplTest {

    @Mock private UserRepository userRepository;
    @Mock private RoleRepository roleRepository;
    @Mock private PasswordEncoder passwordEncoder;
    @Mock private AuthenticationManager authenticationManager;
    @Mock private JwtTokenProvider jwtTokenProvider;

    @InjectMocks private AuthServiceImpl authService;

    @Test
    void register_success() {
        RegisterRequest req = RegisterRequest.builder()
                .fullName("Test User")
                .email("test@example.com")
                .password("Password123!")
                .roles(Set.of(RoleName.AUDITOR))
                .build();

        Role role = Role.builder().roleId(1L).name(RoleName.AUDITOR).build();
        User saved = User.builder()
                .userId(10L)
                .fullName("Test User")
                .email("test@example.com")
                .passwordHash("hashed")
                .enabled(true)
                .roles(Set.of(role))
                .build();

        Authentication auth = new UsernamePasswordAuthenticationToken(new CustomUserDetails(saved), null);

        when(userRepository.existsByEmail("test@example.com")).thenReturn(false);
        when(roleRepository.findByName(RoleName.AUDITOR)).thenReturn(Optional.of(role));
        when(passwordEncoder.encode("Password123!")).thenReturn("hashed");
        when(userRepository.save(any(User.class))).thenReturn(saved);
        when(authenticationManager.authenticate(any())).thenReturn(auth);
        when(jwtTokenProvider.generateToken(auth)).thenReturn("jwt-token");

        AuthResponse response = authService.register(req);

        assertEquals("jwt-token", response.getAccessToken());
        assertEquals("Bearer", response.getTokenType());
        assertEquals("test@example.com", response.getUser().getEmail());
        verify(userRepository).save(any(User.class));
    }

    @Test
    void register_duplicateEmail_throwsConflict() {
        RegisterRequest req = RegisterRequest.builder()
                .fullName("Dup User")
                .email("dup@example.com")
                .password("Password123!")
                .build();

        when(userRepository.existsByEmail("dup@example.com")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> authService.register(req));
        verify(userRepository, never()).save(any());
    }
}
