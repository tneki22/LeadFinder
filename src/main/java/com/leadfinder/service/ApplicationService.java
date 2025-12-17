package com.leadfinder.service;

import com.leadfinder.dto.ApplicationDto;
import com.leadfinder.dto.ApplicationRequest;
import com.leadfinder.entity.*;
import com.leadfinder.repository.OrderApplicationRepository;
import com.leadfinder.repository.OrderRepository;
import com.leadfinder.repository.UserRepository;
import com.leadfinder.util.DtoMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final OrderApplicationRepository applicationRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final DtoMapper mapper;

    @Transactional
    public ApplicationDto apply(String email, Long orderId, ApplicationRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        if (user.getRole() != Role.FREELANCER) {
            throw new AccessDeniedException("Only freelancers can apply");
        }

        Order order = orderRepository.findById(orderId).orElseThrow(() -> new RuntimeException("Order not found"));

        // Prevent applying to own order
        if (order.getCustomer() != null && order.getCustomer().getUser() != null
                && order.getCustomer().getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("Cannot apply to own order");
        }

        OrderApplication app = new OrderApplication();
        app.setOrder(order);
        app.setUser(user);
        app.setMessage(request.getMessage());
        return mapper.toDto(applicationRepository.save(app));
    }

    @Transactional(readOnly = true)
    public List<ApplicationDto> getByOrderForCustomer(String email, Long orderId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        Order order = orderRepository.findById(orderId).orElseThrow(() -> new RuntimeException("Order not found"));

        if (order.getCustomer() == null || order.getCustomer().getUser() == null
                || !order.getCustomer().getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("Not allowed");
        }

        return applicationRepository.findByOrderId(orderId).stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<ApplicationDto> getMyApplications(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        return applicationRepository.findByUserId(user.getId())
                .stream().map(mapper::toDto).collect(Collectors.toList());
    }
}

