package com.i7ol.EcommerceWeb.mapper;
import com.i7ol.EcommerceWeb.dto.request.UserCreationRequest;
import com.i7ol.EcommerceWeb.dto.request.UserUpdateRequest;
import com.i7ol.EcommerceWeb.dto.response.UserResponse;
import com.i7ol.EcommerceWeb.entity.Role;
import com.i7ol.EcommerceWeb.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public interface UserMapper {

    User toUser(UserCreationRequest request);

    UserResponse toUserResponse(User user);

    void updateUser(@MappingTarget User user, UserUpdateRequest request);
    default Set<Role> map(List<String> roles) {
        if (roles == null) return null;
        return roles.stream()
                .map(roleName -> {
                    Role role = new Role();
                    role.setName(roleName); // giả sử Role có field 'name'
                    return role;
                })
                .collect(Collectors.toSet());
    }
}
