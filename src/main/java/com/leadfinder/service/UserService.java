package com.leadfinder.service;

import com.leadfinder.dto.AuthenticationResponse;
import com.leadfinder.entity.CustomerProfile;
import com.leadfinder.entity.FreelancerProfile;
import com.leadfinder.entity.Role;
import com.leadfinder.entity.User;
import com.leadfinder.repository.CustomerProfileRepository;
import com.leadfinder.repository.FreelancerProfileRepository;
import com.leadfinder.repository.UserRepository;
import com.leadfinder.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final FreelancerProfileRepository freelancerRepository;
    private final CustomerProfileRepository customerRepository;
    private final JwtService jwtService;

    @Transactional
    public AuthenticationResponse switchRole(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        
        Role newRole = (user.getRole() == Role.FREELANCER) ? Role.CUSTOMER : Role.FREELANCER;
        user.setRole(newRole);
        
        // Ensure profile exists for new role
        if (newRole == Role.FREELANCER && freelancerRepository.findByUser(user).isEmpty()) {
            FreelancerProfile p = new FreelancerProfile();
            p.setUser(user);
            // Copy name from customer profile if exists
            customerRepository.findByUser(user).ifPresent(c -> p.setDisplayName(c.getName()));
            freelancerRepository.save(p);
        } else if (newRole == Role.CUSTOMER && customerRepository.findByUser(user).isEmpty()) {
            CustomerProfile p = new CustomerProfile();
            p.setUser(user);
            // Copy name from freelancer profile if exists
            freelancerRepository.findByUser(user).ifPresent(f -> p.setName(f.getDisplayName()));
            customerRepository.save(p);
        }
        
        userRepository.save(user);
        
        String newToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder().token(newToken).build();
    }
}

