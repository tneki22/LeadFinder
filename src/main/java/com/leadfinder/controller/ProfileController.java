package com.leadfinder.controller;

import com.leadfinder.dto.FreelancerProfileDto;
import com.leadfinder.dto.OrderDto;
import com.leadfinder.dto.UpdateFreelancerProfileRequest;
import com.leadfinder.service.OrderService;
import com.leadfinder.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/freelancers")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;
    private final OrderService orderService;

    @GetMapping("/me")
    public ResponseEntity<FreelancerProfileDto> getMyProfile(Authentication authentication) {
        return ResponseEntity.ok(profileService.getFreelancerProfile(authentication.getName()));
    }

    @PutMapping("/me")
    public ResponseEntity<FreelancerProfileDto> updateProfile(
            Authentication authentication,
            @RequestBody UpdateFreelancerProfileRequest request
    ) {
        return ResponseEntity.ok(profileService.updateFreelancerProfile(authentication.getName(), request));
    }

    @GetMapping("/me/orders/recommended")
    public ResponseEntity<List<OrderDto>> getRecommendedOrders(Authentication authentication) {
        return ResponseEntity.ok(orderService.getRecommendedOrders(authentication.getName()));
    }
}

