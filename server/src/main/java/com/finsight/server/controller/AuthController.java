package com.finsight.server.controller;

import com.finsight.server.dto.AuthResponse;
import com.finsight.server.dto.GoogleLoginRequest;
import com.finsight.server.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/google")
    public ResponseEntity<AuthResponse> googleLogin(
            @RequestBody GoogleLoginRequest request
    ) {
        try {
            AuthResponse response = authService.googleLogin(request);
            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(401).build();

        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}