package com.i7ol.EcommerceWeb.repository;

import com.i7ol.EcommerceWeb.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role, String> {
    Optional<Role> findByName(String name);
}
