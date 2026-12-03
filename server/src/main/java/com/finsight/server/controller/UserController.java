package com.finsight.server.controller;

import com.finsight.server.entity.User;
import com.finsight.server.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/profile")
    public ResponseEntity<User> getProfile(
            @AuthenticationPrincipal Long authenticatedUserId) {

        return ResponseEntity.ok(
                userService.getProfile(authenticatedUserId)
        );
    }

    @PutMapping("/profile")
    public ResponseEntity<User> updateProfile(
            @AuthenticationPrincipal Long authenticatedUserId,
            @RequestBody User request) {

        return ResponseEntity.ok(
                userService.updateProfile(authenticatedUserId, request)
        );
    }
}
