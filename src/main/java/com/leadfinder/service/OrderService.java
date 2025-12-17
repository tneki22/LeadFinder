package com.leadfinder.service;

import com.leadfinder.dto.CreateOrderRequest;
import com.leadfinder.dto.OrderDto;
import com.leadfinder.entity.*;
import com.leadfinder.repository.*;
import com.leadfinder.util.DtoMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final CustomerProfileRepository customerRepository;
    private final FreelancerProfileRepository freelancerRepository;
    private final UserRepository userRepository;
    private final ProfessionRepository professionRepository;
    private final TagRepository tagRepository;
    private final DtoMapper mapper;

    @Transactional
    public OrderDto createOrder(String userEmail, CreateOrderRequest request) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        
        CustomerProfile customer = customerRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Customer profile not found"));

        Order order = new Order();
        order.setCustomer(customer);
        order.setTitle(request.getTitle());
        order.setDescription(request.getDescription());
        order.setBudget(request.getBudget());
        // Convert LocalDate to LocalDateTime at start of day
        if (request.getDeadline() != null) {
            order.setDeadline(request.getDeadline().atStartOfDay());
        }
        
        if (request.getProfessionId() != null) {
            Profession profession = professionRepository.findById(request.getProfessionId())
                    .orElseThrow(() -> new RuntimeException("Profession not found"));
            order.setProfession(profession);
        }

        if (request.getTagIds() != null) {
            List<Tag> tags = tagRepository.findByIdIn(request.getTagIds());
            order.setTags(new HashSet<>(tags));
        }

        return mapper.toDto(orderRepository.save(order));
    }
    
    @Transactional(readOnly = true)
    public List<OrderDto> getRecommendedOrders(String userEmail) {
         User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
         FreelancerProfile freelancer = freelancerRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Freelancer profile not found"));
         
         if (freelancer.getProfession() == null) {
             return List.of();
         }
         
         List<Long> tagIds = freelancer.getTags().stream().map(Tag::getId).collect(Collectors.toList());
         
         if (tagIds.isEmpty()) {
             return orderRepository.findByProfessionIdAndStatus(freelancer.getProfession().getId(), OrderStatus.PUBLISHED)
                     .stream().map(mapper::toDto).collect(Collectors.toList());
         }
         
         return orderRepository.findRecommendedOrders(freelancer.getProfession().getId(), tagIds)
                 .stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public List<OrderDto> getAllOrders(Long professionId, List<Long> tagIds) {
        if (professionId == null && (tagIds == null || tagIds.isEmpty())) {
            return orderRepository.findByStatus(OrderStatus.PUBLISHED)
                    .stream().map(mapper::toDto).collect(Collectors.toList());
        }
        return orderRepository.findWithFilters(professionId, tagIds)
                .stream().map(mapper::toDto).collect(Collectors.toList());
    }
}
