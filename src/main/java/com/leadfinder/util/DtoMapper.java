package com.leadfinder.util;

import com.leadfinder.dto.*;
import com.leadfinder.entity.*;
import com.leadfinder.repository.FreelancerProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class DtoMapper {

    private final FreelancerProfileRepository freelancerProfileRepository;

    public ProfessionDto toDto(Profession profession) {
        if (profession == null) return null;
        ProfessionDto dto = new ProfessionDto();
        dto.setId(profession.getId());
        dto.setName(profession.getName());
        dto.setDescription(profession.getDescription());
        return dto;
    }

    public TagDto toDto(Tag tag) {
        if (tag == null) return null;
        TagDto dto = new TagDto();
        dto.setId(tag.getId());
        dto.setName(tag.getName());
        dto.setDescription(tag.getDescription());
        return dto;
    }

    public OrderDto toDto(Order order) {
        if (order == null) return null;
        OrderDto dto = new OrderDto();
        dto.setId(order.getId());
        dto.setTitle(order.getTitle());
        dto.setDescription(order.getDescription());
        dto.setBudget(order.getBudget());
        dto.setStatus(order.getStatus());
        dto.setCreatedAt(order.getCreatedAt());
        dto.setDeadline(order.getDeadline());
        dto.setProfession(toDto(order.getProfession()));
        if (order.getCustomer() != null) {
            dto.setCustomerId(order.getCustomer().getId());
            if (order.getCustomer().getUser() != null) {
                dto.setCustomerUserId(order.getCustomer().getUser().getId());
            }
        }
        if (order.getTags() != null) {
            dto.setTags(order.getTags().stream().map(this::toDto).collect(Collectors.toList()));
        }
        return dto;
    }
    
    public FreelancerProfileDto toDto(FreelancerProfile profile) {
        if (profile == null) return null;
        FreelancerProfileDto dto = new FreelancerProfileDto();
        dto.setId(profile.getId());
        dto.setDisplayName(profile.getDisplayName());
        dto.setBio(profile.getBio());
        dto.setProfession(toDto(profile.getProfession()));
        if (profile.getTags() != null) {
            dto.setTags(profile.getTags().stream().map(this::toDto).collect(Collectors.toList()));
        }
        return dto;
    }

    public CustomerProfileDto toDto(CustomerProfile profile) {
        if (profile == null) return null;
        CustomerProfileDto dto = new CustomerProfileDto();
        dto.setId(profile.getId());
        dto.setName(profile.getName());
        dto.setContacts(profile.getContacts());
        return dto;
    }

    public ApplicationDto toDto(OrderApplication app) {
        if (app == null) return null;
        ApplicationDto dto = new ApplicationDto();
        dto.setId(app.getId());
        dto.setOrderId(app.getOrder().getId());
        dto.setOrderTitle(app.getOrder().getTitle());
        dto.setUserId(app.getUser().getId());
        dto.setUserEmail(app.getUser().getEmail());
        dto.setMessage(app.getMessage());
        dto.setCreatedAt(app.getCreatedAt());
        
        freelancerProfileRepository.findByUser(app.getUser()).ifPresent(p -> {
            dto.setFreelancerName(p.getDisplayName());
            if (p.getProfession() != null) {
                dto.setFreelancerProfession(p.getProfession().getName());
            }
        });
        
        return dto;
    }
}
