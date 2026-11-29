package com.finsight.server.service;

import com.finsight.server.controller.AuthController;
import com.finsight.server.dto.GoogleLoginRequest;
import com.finsight.server.entity.User;
import com.finsight.server.repository.UserRepository;
import com.finsight.server.util.JwtUtil;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import io.jsonwebtoken.Jwt;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final GoogleIdTokenVerifier verifier;
    private final JwtUtil jwtUtil;


    public AuthService(GoogleIdTokenVerifier verifier, JwtUtil jwtUtil, UserRepository userRepository) {
        this.verifier = verifier;
        this.jwtUtil = jwtUtil;
    }

    public GoogleIdToken.Payload verifyToken(String idTokenString) throws Exception{
        GoogleIdToken idToken = verifier.verify(idTokenString);
        if(idToken != null){
            GoogleIdToken.Payload payload = idToken.getPayload();
            String userId = payload.getSubject();
            String email = payload.getEmail();
            String googleId = payload.getSubject();

            return jwtUtil.generateToken(email);
        }
        throw new IllegalArgumentException("Invalid Google ID Token");
    }

}
