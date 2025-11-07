package com.i7ol.EcommerceWeb.service;

import com.i7ol.EcommerceWeb.dto.request.UserCreationRequest;
import com.i7ol.EcommerceWeb.dto.request.UserUpdateRequest;
import com.i7ol.EcommerceWeb.dto.response.UserResponse;
import com.i7ol.EcommerceWeb.entity.Role;
import com.i7ol.EcommerceWeb.enums.RoleEnum;
import com.i7ol.EcommerceWeb.entity.User;
import com.i7ol.EcommerceWeb.exception.AppException;
import com.i7ol.EcommerceWeb.exception.ErrorCode;
import com.i7ol.EcommerceWeb.mapper.UserMapper;
import com.i7ol.EcommerceWeb.repository.RoleRepository;
import com.i7ol.EcommerceWeb.repository.UserRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.security.access.prepost.PostAuthorize;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserService {

    RoleRepository roleRepository;
    UserRepository userRepository;
    UserMapper userMapper;
    PasswordEncoder passwordEncoder;

    public User createUser(UserCreationRequest request) {
        if (userRepository.existsByUsername(request.getUsername()))
            throw new AppException(ErrorCode.USER_EXISTED);

        User user = userMapper.toUser(request);
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // Lấy role "USER" từ DB, nếu chưa có thì tạo mới
        Role userRole = roleRepository.findById(RoleEnum.USER.name())
                .orElseGet(() -> {
                    Role newRole = Role.builder()
                            .name(RoleEnum.USER.name())
                            .description("Default user role")
                            .build();
                    return roleRepository.save(newRole);
                });

        Set<Role> roles = new HashSet<>();
        roles.add(userRole);
        user.setRoles(roles);

        return userRepository.save(user);
    }
    @PreAuthorize("hasRole('ADMIN')")
    public List<User> getUsers() {
        return userRepository.findAll();
    }

    @PostAuthorize("returnObject.username == authentication.name or hasRole('ADMIN')")
    public UserResponse getUser(String id) {
        return userMapper.toUserResponse(
                userRepository.findById(id)
                        .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_EXISTED))
        );
    }
    @PostAuthorize("returnObject.username == authentication.name or hasRole('ADMIN')")
    public UserResponse updateUser(String userId, UserUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_EXISTED));

        userMapper.updateUser(user, request);

        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        return userMapper.toUserResponse(userRepository.save(user));
    }
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteUser(String userId) {
        userRepository.deleteById(userId);
    }
}
