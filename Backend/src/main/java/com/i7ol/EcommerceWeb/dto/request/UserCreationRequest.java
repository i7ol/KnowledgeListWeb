package com.i7ol.EcommerceWeb.dto.request;


import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import jakarta.validation.constraints.Size;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class UserCreationRequest {
    @NotBlank(message = "Username cannot be empty")
    @Size(min = 3, message = "USERNAME_INVALID")
    String username;

    @NotBlank(message = "Password cannot be empty")
    @Size(min = 4, message = "INVALID_PASSWORD")
    String password;

    String firstname;

    String lastname;

    LocalDate dob;

    @Email(message = "Invalid email format")
    @NotBlank(message = "Email cannot be empty")
    String email;

    String phone;

    String address;

}