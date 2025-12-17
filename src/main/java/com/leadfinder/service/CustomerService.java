package com.leadfinder.service;

import com.leadfinder.dto.CustomerProfileDto;
import com.leadfinder.dto.UpdateCustomerProfileRequest;
import com.leadfinder.entity.CustomerProfile;
import com.leadfinder.entity.User;
import com.leadfinder.repository.CustomerProfileRepository;
import com.leadfinder.repository.UserRepository;
import com.leadfinder.util.DtoMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerProfileRepository customerRepository;
    private final UserRepository userRepository;
    private final DtoMapper mapper;

    @Transactional(readOnly = true)
    public CustomerProfileDto getCustomerProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return mapper.toDto(customerRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Profile not found")));
    }

    @Transactional
    public CustomerProfileDto updateCustomerProfile(String email, UpdateCustomerProfileRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        CustomerProfile profile = customerRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        if (request.getName() != null) profile.setName(request.getName());
        if (request.getContacts() != null) profile.setContacts(request.getContacts());

        return mapper.toDto(customerRepository.save(profile));
    }
}

