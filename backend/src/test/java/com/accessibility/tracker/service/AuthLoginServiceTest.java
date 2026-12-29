package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.AuthDtos.*;
import com.accessibility.tracker.dto.MessageResponse;
import com.accessibility.tracker.entity.Role;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.enums.RoleName;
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
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthLoginServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private RoleRepository roleRepository;
    @Mock private PasswordEncoder passwordEncoder;
    @Mock private AuthenticationManager authenticationManager;
    @Mock private JwtTokenProvider jwtTokenProvider;
    @InjectMocks private AuthServiceImpl authService;

    @Test
    void login_returnsBearerTokenAndUserProfile() {
        User user = User.builder()
                .userId(1L)
                .fullName("Jane Auditor")
                .email("jane@example.com")
                .passwordHash("hashed")
                .enabled(true)
                .roles(Set.of(Role.builder().roleId(1L).name(RoleName.AUDITOR).build()))
                .build();
        Authentication auth = new UsernamePasswordAuthenticationToken(new CustomUserDetails(user), null);
        when(authenticationManager.authenticate(any())).thenReturn(auth);
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(jwtTokenProvider.generateToken(auth)).thenReturn("sample-jwt");

        AuthResponse response = authService.login(new LoginRequest("jane@example.com", "Password123!"));

        assertEquals("Bearer", response.getTokenType());
        assertEquals("sample-jwt", response.getAccessToken());
        assertEquals("jane@example.com", response.getUser().getEmail());
    }

    @Test
    void logout_returnsClientDiscardMessage() {
        MessageResponse response = authService.logout();
        assertNotNull(response.getMessage());
        assertTrue(response.getMessage().toLowerCase().contains("logged out"));
    }
}
