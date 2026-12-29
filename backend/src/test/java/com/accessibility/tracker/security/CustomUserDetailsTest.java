package com.accessibility.tracker.security;

import com.accessibility.tracker.entity.Role;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.enums.RoleName;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

class CustomUserDetailsTest {

    @Test
    void mapsUserRolesToSpringAuthorities() {
        User user = User.builder()
                .userId(7L)
                .fullName("Dev User")
                .email("dev@example.com")
                .passwordHash("encoded")
                .enabled(true)
                .roles(Set.of(Role.builder().roleId(2L).name(RoleName.DEVELOPER).build()))
                .build();

        CustomUserDetails details = new CustomUserDetails(user);

        assertEquals(7L, details.getUserId());
        assertEquals("dev@example.com", details.getUsername());
        assertTrue(details.isEnabled());
        assertTrue(details.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_DEVELOPER")));
    }
}
