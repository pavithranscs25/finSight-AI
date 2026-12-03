
package com.finsight.server.service;

import com.finsight.server.entity.User;
import com.finsight.server.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User getProfile(Long userId) {

        return userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    public User updateProfile(Long userId, User request) {

        User existingUser = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        existingUser.setName(request.getName());
        existingUser.setEmail(request.getEmail());

        return userRepository.save(existingUser);
    }
}
