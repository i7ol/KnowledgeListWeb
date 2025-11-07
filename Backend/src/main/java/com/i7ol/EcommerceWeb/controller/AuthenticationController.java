package com.i7ol.EcommerceWeb.controller;

import com.i7ol.EcommerceWeb.dto.request.ApiResponse;
import com.i7ol.EcommerceWeb.dto.request.AuthenticationRequest;
import com.i7ol.EcommerceWeb.dto.response.AuthenticationResponse;
import com.i7ol.EcommerceWeb.service.AuthenticationService;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.text.ParseException;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class AuthenticationController {


    AuthenticationService authenticationService;



    @PostMapping("/token")
    ApiResponse<AuthenticationResponse> authenticate(@RequestBody AuthenticationRequest request){
        var result = authenticationService.authenticate(request);
        return  ApiResponse.<AuthenticationResponse>builder()
                .result(result)
                .build();

    }



}
