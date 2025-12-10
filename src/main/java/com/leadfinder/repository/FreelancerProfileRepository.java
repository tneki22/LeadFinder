package com.leadfinder.repository;

import com.leadfinder.entity.FreelancerProfile;
import com.leadfinder.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface FreelancerProfileRepository extends JpaRepository<FreelancerProfile, Long> {
    Optional<FreelancerProfile> findByUser(User user);
}
