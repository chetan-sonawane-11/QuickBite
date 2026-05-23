package com.fooddelivery.service;

import com.fooddelivery.dto.LoginRequest;
import com.fooddelivery.dto.RestaurantRegistrationRequest;
import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.repository.RestaurantRepository;
import com.fooddelivery.security.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RestaurantService {
    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public Restaurant registerRestaurant(RestaurantRegistrationRequest request) {
        if (restaurantRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Error: Email is already taken!");
        }

        Restaurant restaurant = new Restaurant(
                request.getName(),
                request.getEmail(),
                passwordEncoder.encode(request.getPassword()),
                request.getAddress(),
                request.getPhone(),
                request.getDescription()
        );

        return restaurantRepository.save(restaurant);
    }

    public UserPrincipal authenticateRestaurant(LoginRequest loginRequest) {
        Optional<Restaurant> restaurantOptional = restaurantRepository.findByEmail(loginRequest.getEmail());
        
        if (restaurantOptional.isEmpty()) {
            throw new RuntimeException("Error: Restaurant not found!");
        }

        Restaurant restaurant = restaurantOptional.get();
        
        if (!passwordEncoder.matches(loginRequest.getPassword(), restaurant.getPassword())) {
            throw new RuntimeException("Error: Invalid password!");
        }

        return UserPrincipal.create(restaurant);
    }

    public List<Restaurant> getAllRestaurants() {
        return restaurantRepository.findAll();
    }

    public List<Restaurant> searchRestaurants(String location, String keyword) {
        return restaurantRepository.findActiveRestaurantsByLocationAndKeyword(location, keyword);
    }

    public Restaurant getRestaurantById(Long id) {
        return restaurantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Error: Restaurant not found!"));
    }

    public Restaurant getRestaurantByEmail(String email) {
        return restaurantRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Error: Restaurant not found!"));
    }
}


