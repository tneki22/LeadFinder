package com.leadfinder.controller;

import com.leadfinder.dto.CreateOrderRequest;
import com.leadfinder.dto.OrderDto;
import com.leadfinder.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<OrderDto> createOrder(Authentication authentication, @RequestBody CreateOrderRequest request) {
        return ResponseEntity.ok(orderService.createOrder(authentication.getName(), request));
    }

    @GetMapping
    public ResponseEntity<List<OrderDto>> getAllOrders(
        @RequestParam(required = false) Long professionId,
        @RequestParam(required = false) List<Long> tagIds
    ) {
        return ResponseEntity.ok(orderService.getAllOrders(professionId, tagIds));
    }
}
