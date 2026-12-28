package com.accessibility.tracker.repository;

import com.accessibility.tracker.entity.Role;
import com.accessibility.tracker.enums.RoleName;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role, Long> {
    Optional<Role> findByName(RoleName name);
}
