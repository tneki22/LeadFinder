package com.leadfinder.service;

import com.leadfinder.dto.FreelancerProfileDto;
import com.leadfinder.dto.UpdateFreelancerProfileRequest;
import com.leadfinder.entity.FreelancerProfile;
import com.leadfinder.entity.Profession;
import com.leadfinder.entity.Tag;
import com.leadfinder.entity.User;
import com.leadfinder.repository.FreelancerProfileRepository;
import com.leadfinder.repository.ProfessionRepository;
import com.leadfinder.repository.TagRepository;
import com.leadfinder.repository.UserRepository;
import com.leadfinder.util.DtoMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final FreelancerProfileRepository freelancerRepository;
    private final UserRepository userRepository;
    private final ProfessionRepository professionRepository;
    private final TagRepository tagRepository;
    private final DtoMapper mapper;

    @Transactional(readOnly = true)
    public FreelancerProfileDto getFreelancerProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return mapper.toDto(freelancerRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Profile not found")));
    }

    @Transactional
    public FreelancerProfileDto updateFreelancerProfile(String email, UpdateFreelancerProfileRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        FreelancerProfile profile = freelancerRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        if (request.getDisplayName() != null) profile.setDisplayName(request.getDisplayName());
        if (request.getBio() != null) profile.setBio(request.getBio());
        
        if (request.getProfessionId() != null) {
            Profession profession = professionRepository.findById(request.getProfessionId())
                    .orElseThrow(() -> new RuntimeException("Profession not found"));
            profile.setProfession(profession);
        }

        if (request.getTagIds() != null) {
            List<Tag> tags = tagRepository.findByIdIn(request.getTagIds());
            profile.setTags(new HashSet<>(tags));
        }

        return mapper.toDto(freelancerRepository.save(profile));
    }
}

