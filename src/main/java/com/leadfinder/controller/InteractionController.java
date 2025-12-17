package com.leadfinder.controller;

import com.leadfinder.dto.OrderDto;
import com.leadfinder.service.InteractionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class InteractionController {

    private final InteractionService interactionService;

    @PostMapping("/{id}/favorite")
    public ResponseEntity<Void> toggleFavorite(Authentication authentication, @PathVariable Long id) {
        interactionService.toggleFavorite(authentication.getName(), id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/hide")
    public ResponseEntity<Void> hideOrder(Authentication authentication, @PathVariable Long id) {
        interactionService.hideOrder(authentication.getName(), id);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}/hide")
    public ResponseEntity<Void> unhideOrder(Authentication authentication, @PathVariable Long id) {
        interactionService.unhideOrder(authentication.getName(), id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/favorites")
    public ResponseEntity<List<OrderDto>> getFavorites(Authentication authentication) {
        return ResponseEntity.ok(interactionService.getFavorites(authentication.getName()));
    }

    @GetMapping("/hidden")
    public ResponseEntity<List<OrderDto>> getHidden(Authentication authentication) {
        return ResponseEntity.ok(interactionService.getHidden(authentication.getName()));
    }
}

