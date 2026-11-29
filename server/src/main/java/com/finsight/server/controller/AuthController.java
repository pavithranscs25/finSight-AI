package com.finsight.server.controller;

import com.finsight.server.dto.AuthResponse;
import com.finsight.server.dto.GoogleLoginRequest;
import com.finsight.server.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.net.Authenticator;

@RestController
@RequestMapping("api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService){
        this.authService = authService;
    }

    @PostMapping("/google")
    public AuthResponse validateUser(@RequestBody GoogleLoginRequest request){
        try {
            String jwtToken = authService.verifyToken(request.getToken());
            return ResponseEntity.ok(Map.of("token", jwtToken));
        } catch(Exception e){
            return ResponseEntity.status(401).body(Map.of("error", e.getMessage));
        }
    }

}
