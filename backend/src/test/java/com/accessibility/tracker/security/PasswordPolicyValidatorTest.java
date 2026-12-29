package com.accessibility.tracker.security;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class PasswordPolicyValidatorTest {

    @Test
    void acceptsStrongPassword() {
        assertTrue(PasswordPolicyValidator.isStrong("StrongPass1"));
    }

    @Test
    void rejectsWeakPasswords() {
        assertFalse(PasswordPolicyValidator.isStrong("short1"));
        assertFalse(PasswordPolicyValidator.isStrong("alllowercase1"));
        assertFalse(PasswordPolicyValidator.isStrong("NoDigitsHere"));
    }
}
