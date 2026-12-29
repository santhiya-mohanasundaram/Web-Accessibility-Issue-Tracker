package com.accessibility.tracker.security;

import com.accessibility.tracker.entity.Role;
import com.accessibility.tracker.entity.User;
import com.accessibility.tracker.enums.RoleName;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import java.util.Base64;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

class JwtTokenProviderTest {

    private static final String TEST_SECRET = Base64.getEncoder()
            .encodeToString("0123456789abcdef0123456789abcdef".getBytes());

    @Test
    void generateAndValidateToken_succeeds() {
        JwtTokenProvider provider = new JwtTokenProvider(TEST_SECRET, 3600000L);
        User user = User.builder()
                .userId(42L)
                .fullName("Admin User")
                .email("admin@example.com")
                .passwordHash("hashed")
                .enabled(true)
                .roles(Set.of(Role.builder().roleId(1L).name(RoleName.ADMIN).build()))
                .build();
        UsernamePasswordAuthenticationToken auth =
                new UsernamePasswordAuthenticationToken(new CustomUserDetails(user), null);

        String token = provider.generateToken(auth);

        assertTrue(provider.validateToken(token));
        assertEquals("admin@example.com", provider.getEmailFromToken(token));
    }

    @Test
    void validateToken_rejectsMalformedToken() {
        JwtTokenProvider provider = new JwtTokenProvider(TEST_SECRET, 3600000L);
        assertFalse(provider.validateToken("not-a-valid-jwt"));
    }
}
