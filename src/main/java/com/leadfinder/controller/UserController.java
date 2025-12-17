package com.leadfinder.controller;

import com.leadfinder.dto.AuthenticationResponse;
import com.leadfinder.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping("/switch-role")
    public ResponseEntity<AuthenticationResponse> switchRole(Authentication authentication) {
        return ResponseEntity.ok(userService.switchRole(authentication.getName()));
    }
}

