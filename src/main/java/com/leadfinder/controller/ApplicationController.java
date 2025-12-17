package com.leadfinder.controller;

import com.leadfinder.dto.ApplicationDto;
import com.leadfinder.dto.ApplicationRequest;
import com.leadfinder.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    @PostMapping("/orders/{orderId}")
    public ResponseEntity<ApplicationDto> apply(
            Authentication authentication,
            @PathVariable Long orderId,
            @RequestBody ApplicationRequest request
    ) {
        return ResponseEntity.ok(applicationService.apply(authentication.getName(), orderId, request));
    }

    @GetMapping("/orders/{orderId}")
    public ResponseEntity<List<ApplicationDto>> getByOrder(Authentication authentication, @PathVariable Long orderId) {
        return ResponseEntity.ok(applicationService.getByOrderForCustomer(authentication.getName(), orderId));
    }

    @GetMapping("/me")
    public ResponseEntity<List<ApplicationDto>> myApplications(Authentication authentication) {
        return ResponseEntity.ok(applicationService.getMyApplications(authentication.getName()));
    }
}

