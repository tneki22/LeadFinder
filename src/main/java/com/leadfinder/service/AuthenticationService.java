package com.leadfinder.service;

import com.leadfinder.dto.AuthenticationRequest;
import com.leadfinder.dto.AuthenticationResponse;
import com.leadfinder.dto.RegisterRequest;
import com.leadfinder.entity.CustomerProfile;
import com.leadfinder.entity.FreelancerProfile;
import com.leadfinder.entity.Role;
import com.leadfinder.entity.User;
import com.leadfinder.repository.CustomerProfileRepository;
import com.leadfinder.repository.FreelancerProfileRepository;
import com.leadfinder.repository.UserRepository;
import com.leadfinder.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final UserRepository userRepository;
    private final FreelancerProfileRepository freelancerProfileRepository;
    private final CustomerProfileRepository customerProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public AuthenticationResponse register(RegisterRequest request) {
        var user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());

        User savedUser = userRepository.save(user);

        if (request.getRole() == Role.FREELANCER) {
            FreelancerProfile profile = new FreelancerProfile();
            profile.setUser(savedUser);
            profile.setDisplayName(request.getDisplayName()); // Set nickname
            freelancerProfileRepository.save(profile);
        } else if (request.getRole() == Role.CUSTOMER) {
            CustomerProfile profile = new CustomerProfile();
            profile.setUser(savedUser);
            profile.setName(request.getDisplayName()); // Set name for customer too
            customerProfileRepository.save(profile);
        }

        var jwtToken = jwtService.generateToken(savedUser);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .build();
    }

    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        var user = userRepository.findByEmail(request.getEmail())
                .orElseThrow();
        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .build();
    }
}
