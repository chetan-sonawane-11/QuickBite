package com.fooddelivery.controller;

import com.fooddelivery.dto.*;
import com.fooddelivery.security.JwtUtils;
import com.fooddelivery.security.UserPrincipal;
import com.fooddelivery.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AuthController {
    
    @GetMapping("/test")
    public ResponseEntity<?> test() {
        return ResponseEntity.ok("Backend is running!");
    }
    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserService userService;

    @Autowired
    private RestaurantService restaurantService;

    @Autowired
    private DeliveryPersonService deliveryPersonService;

    @Autowired
    private JwtUtils jwtUtils;

    // User Authentication
    @PostMapping("/users/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody UserRegistrationRequest request) {
        try {
            var user = userService.registerUser(request);
            return ResponseEntity.ok("User registered successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/users/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        try {
            System.out.println("Login request received - Email: " + loginRequest.getEmail() + ", Password: " + (loginRequest.getPassword() != null ? "***" : "null"));
            
            if (loginRequest.getEmail() == null || loginRequest.getPassword() == null) {
                System.out.println("Missing email or password");
                return ResponseEntity.badRequest().body("Email and password are required");
            }
            
            UserPrincipal userPrincipal = userService.authenticateUser(loginRequest);
            Authentication authentication = new UsernamePasswordAuthenticationToken(
                    userPrincipal, null, userPrincipal.getAuthorities());
            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = jwtUtils.generateJwtToken(authentication);

            System.out.println("Login successful for user: " + userPrincipal.getEmail());
            return ResponseEntity.ok(new JwtResponse(jwt, userPrincipal.getId(), 
                    userPrincipal.getEmail(), userPrincipal.getRole()));
        } catch (RuntimeException e) {
            System.out.println("Login error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Restaurant Authentication
    @PostMapping("/restaurants/register")
    public ResponseEntity<?> registerRestaurant(@Valid @RequestBody RestaurantRegistrationRequest request) {
        try {
            var restaurant = restaurantService.registerRestaurant(request);
            return ResponseEntity.ok("Restaurant registered successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/restaurants/login")
    public ResponseEntity<?> authenticateRestaurant(@Valid @RequestBody LoginRequest loginRequest) {
        try {
            UserPrincipal userPrincipal = restaurantService.authenticateRestaurant(loginRequest);
            Authentication authentication = new UsernamePasswordAuthenticationToken(
                    userPrincipal, null, userPrincipal.getAuthorities());
            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = jwtUtils.generateJwtToken(authentication);

            return ResponseEntity.ok(new JwtResponse(jwt, userPrincipal.getId(), 
                    userPrincipal.getEmail(), userPrincipal.getRole()));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Delivery Person Authentication
    @PostMapping("/delivery/register")
    public ResponseEntity<?> registerDeliveryPerson(@Valid @RequestBody DeliveryPersonRegistrationRequest request) {
        try {
            var deliveryPerson = deliveryPersonService.registerDeliveryPerson(request);
            return ResponseEntity.ok("Delivery person registered successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/delivery/login")
    public ResponseEntity<?> authenticateDeliveryPerson(@Valid @RequestBody LoginRequest loginRequest) {
        try {
            UserPrincipal userPrincipal = deliveryPersonService.authenticateDeliveryPerson(loginRequest);
            Authentication authentication = new UsernamePasswordAuthenticationToken(
                    userPrincipal, null, userPrincipal.getAuthorities());
            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = jwtUtils.generateJwtToken(authentication);

            return ResponseEntity.ok(new JwtResponse(jwt, userPrincipal.getId(), 
                    userPrincipal.getEmail(), userPrincipal.getRole()));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/users/logout")
    public ResponseEntity<?> logoutUser() {
        return ResponseEntity.ok("User logged out successfully!");
    }

    @PostMapping("/restaurants/logout")
    public ResponseEntity<?> logoutRestaurant() {
        return ResponseEntity.ok("Restaurant logged out successfully!");
    }

    @PostMapping("/delivery/logout")
    public ResponseEntity<?> logoutDeliveryPerson() {
        return ResponseEntity.ok("Delivery person logged out successfully!");
    }
}


