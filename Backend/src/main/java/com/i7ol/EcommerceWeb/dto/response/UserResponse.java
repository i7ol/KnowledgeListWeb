package com.i7ol.EcommerceWeb.dto.response;

import com.i7ol.EcommerceWeb.entity.Role;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.time.LocalDate;
import java.util.Set;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE)
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponse {
    String userId;
    String username;
    String firstname;
    String lastname;
    LocalDate dob;
    String email;
    String phone;
    String address;
    Set<Role> roles;
}
