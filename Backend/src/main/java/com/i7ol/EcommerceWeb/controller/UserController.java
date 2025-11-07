package com.i7ol.EcommerceWeb.controller;

import com.i7ol.EcommerceWeb.dto.request.ApiResponse;
import com.i7ol.EcommerceWeb.dto.request.UserCreationRequest;
import com.i7ol.EcommerceWeb.dto.request.UserUpdateRequest;
import com.i7ol.EcommerceWeb.dto.response.UserResponse;
import com.i7ol.EcommerceWeb.entity.User;
import com.i7ol.EcommerceWeb.repository.UserRepository;
import com.i7ol.EcommerceWeb.service.UserService;
import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
public class UserController {
    UserRepository userRepository;
    UserService userService;
    @PostMapping
    public ResponseEntity<ApiResponse<User>> createUser(@RequestBody @Valid UserCreationRequest request) {
        User createdUser = userService.createUser(request);

        ApiResponse<User> response = ApiResponse.<User>builder()
                .code(200)
                .message("User created successfully")
                .result(createdUser)
                .build();

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }


    @GetMapping
    List<User> getUsers(){
        return userService.getUsers();
    }

    @GetMapping("/{userId}")
    UserResponse getUser(@PathVariable("userId") String userId){
        return userService.getUser(userId);
    }

    @PutMapping("/{userId}")
    UserResponse updateUser(@PathVariable String userId , @RequestBody UserUpdateRequest request){
        return userService.updateUser(userId, request);
    }

//    @DeleteMapping("/{userId}")
//    String deleteUser(@PathVariable String userId){
//         return userService.deleteUser(userId);
//    }
    @DeleteMapping("/{userId}")
    public ResponseEntity<ApiResponse<Void>> deleteUser(@PathVariable String userId) {
        userService.deleteUser(userId);
        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .code(200)
                .message("User has been deleted successfully")
                .build();
        return ResponseEntity.ok(response);
    }

}
