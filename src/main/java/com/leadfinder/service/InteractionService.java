package com.leadfinder.service;

import com.leadfinder.dto.OrderDto;
import com.leadfinder.entity.*;
import com.leadfinder.repository.*;
import com.leadfinder.util.DtoMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InteractionService {

    private final FavoriteOrderRepository favoriteRepository;
    private final HiddenOrderRepository hiddenRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final DtoMapper mapper;

    @Transactional
    public void toggleFavorite(String email, Long orderId) {
        User user = userRepository.findByEmail(email).orElseThrow();
        if (favoriteRepository.existsByUserIdAndOrderId(user.getId(), orderId)) {
            favoriteRepository.deleteByUserIdAndOrderId(user.getId(), orderId);
        } else {
            FavoriteOrder fav = new FavoriteOrder();
            fav.setUserId(user.getId());
            fav.setOrderId(orderId);
            favoriteRepository.save(fav);
        }
    }

    @Transactional
    public void hideOrder(String email, Long orderId) {
        User user = userRepository.findByEmail(email).orElseThrow();
        if (!hiddenRepository.existsByUserIdAndOrderId(user.getId(), orderId)) {
            HiddenOrder hidden = new HiddenOrder();
            hidden.setUserId(user.getId());
            hidden.setOrderId(orderId);
            hiddenRepository.save(hidden);
        }
    }

    @Transactional
    public void unhideOrder(String email, Long orderId) {
        User user = userRepository.findByEmail(email).orElseThrow();
        hiddenRepository.deleteByUserIdAndOrderId(user.getId(), orderId);
    }

    @Transactional(readOnly = true)
    public List<OrderDto> getFavorites(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        List<Long> orderIds = favoriteRepository.findByUserId(user.getId())
                .stream().map(FavoriteOrder::getOrderId).collect(Collectors.toList());
        return orderRepository.findAllById(orderIds)
                .stream().map(mapper::toDto).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<OrderDto> getHidden(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        List<Long> orderIds = hiddenRepository.findByUserId(user.getId())
                .stream().map(HiddenOrder::getOrderId).collect(Collectors.toList());
        return orderRepository.findAllById(orderIds)
                .stream().map(mapper::toDto).collect(Collectors.toList());
    }
}

