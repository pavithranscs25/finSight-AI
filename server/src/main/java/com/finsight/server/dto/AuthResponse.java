package com.finsight.server.dto;


import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AuthResponse {

    private String idToken;

    public String getIdToken() {
        return idToken;
    }

    public void setIdToken(String idToken) {
        this.idToken = idToken;
    }
}
