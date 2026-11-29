package com.finsight.server.service;

import com.finsight.server.controller.AuthController;
import com.finsight.server.dto.GoogleLoginRequest;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final GoogleIdTokenVerifier verifier;

    public AuthService(GoogleIdTokenVerifier verifier){
        this.verifier = verifier;
    }

    public GoogleIdToken.Payload verifyToken(String idTokenString) throws Exception{
        GoogleIdToken idToken = verifier.verify(idTokenString);
        if(idToken != null){
            GoogleIdToken.Payload payload = idToken.getPayload();
            String userId = payload.getSubject();
            String email = payload.getEmail();
            return payload;
        }
        throw new IllegalArgumentException("Invalid Google ID Token");
    }

}
