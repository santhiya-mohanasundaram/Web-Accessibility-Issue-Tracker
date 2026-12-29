package com.accessibility.tracker.service;

import com.accessibility.tracker.dto.AuthDtos.*;
import com.accessibility.tracker.dto.MessageResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    MessageResponse logout();
    UserProfileResponse getCurrentUserProfile(String email);
    MessageResponse changePassword(String email, ChangePasswordRequest request);
    MessageResponse forgotPassword(ForgotPasswordRequest request);
    MessageResponse resetPassword(ResetPasswordRequest request);
}
