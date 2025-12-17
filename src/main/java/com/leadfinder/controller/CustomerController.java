package com.leadfinder.controller;

import com.leadfinder.dto.CustomerProfileDto;
import com.leadfinder.dto.UpdateCustomerProfileRequest;
import com.leadfinder.service.CustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/customers")
@RequiredArgsConstructor
public class CustomerController {

    private final CustomerService customerService;

    @GetMapping("/me")
    public ResponseEntity<CustomerProfileDto> getMyProfile(Authentication authentication) {
        return ResponseEntity.ok(customerService.getCustomerProfile(authentication.getName()));
    }

    @PutMapping("/me")
    public ResponseEntity<CustomerProfileDto> updateProfile(
            Authentication authentication,
            @RequestBody UpdateCustomerProfileRequest request
    ) {
        return ResponseEntity.ok(customerService.updateCustomerProfile(authentication.getName(), request));
    }
}

