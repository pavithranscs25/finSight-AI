package com.finsight.server.service;

import com.finsight.server.dto.AuthResponse;
import com.finsight.server.dto.GoogleLoginRequest;
import com.finsight.server.entity.User;
import com.finsight.server.repository.UserRepository;
import com.finsight.server.util.JwtUtil;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final GoogleIdTokenVerifier verifier;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;

    public AuthService(
            GoogleIdTokenVerifier verifier,
            JwtUtil jwtUtil,
            UserRepository userRepository
    ) {
        this.verifier = verifier;
        this.jwtUtil = jwtUtil;
        this.userRepository = userRepository;
    }

    public AuthResponse googleLogin(GoogleLoginRequest request) throws Exception {

        GoogleIdToken idToken = verifier.verify(request.getToken());

        if (idToken == null) {
            throw new IllegalArgumentException("Invalid Google ID token");
        }

        GoogleIdToken.Payload payload = idToken.getPayload();

        if (Boolean.FALSE.equals(payload.getEmailVerified())) {
            throw new IllegalArgumentException("Google email is not verified");
        }

        String email = payload.getEmail();
        String name = (String) payload.get("name");
        String picture = (String) payload.get("picture");

        User user = userRepository.findByEmail(email)
                .orElseGet(() -> {
                    User newUser = new User();
                    newUser.setName(name);
                    newUser.setEmail(email);
                    newUser.setPassword(null);

                    return userRepository.save(newUser);
                });

        String jwtToken = jwtUtil.generateToken(user.getId());

        AuthResponse response = new AuthResponse();

        response.setToken(jwtToken);
        response.setId(user.getId());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        response.setPicture(picture);

        return response;
    }
}