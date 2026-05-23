package com.fooddelivery.service;

import com.fooddelivery.entity.FoodItem;
import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.repository.FoodItemRepository;
import com.fooddelivery.repository.RestaurantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class FoodItemService {
    @Autowired
    private FoodItemRepository foodItemRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    public FoodItem addFoodItem(Long restaurantId, String name, String description, 
                               BigDecimal price, String category, String imageUrl) {
        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new RuntimeException("Error: Restaurant not found!"));

        FoodItem foodItem = new FoodItem(name, description, price, category, restaurant);
        foodItem.setImageUrl(imageUrl);
        
        return foodItemRepository.save(foodItem);
    }

    public FoodItem updateFoodItem(Long itemId, String name, String description, 
                                  BigDecimal price, String category, Boolean isAvailable, String imageUrl) {
        FoodItem foodItem = foodItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Error: Food item not found!"));

        if (name != null) foodItem.setName(name);
        if (description != null) foodItem.setDescription(description);
        if (price != null) foodItem.setPrice(price);
        if (category != null) foodItem.setCategory(category);
        if (isAvailable != null) foodItem.setIsAvailable(isAvailable);
        if (imageUrl != null) foodItem.setImageUrl(imageUrl);

        return foodItemRepository.save(foodItem);
    }

    public void deleteFoodItem(Long itemId) {
        FoodItem foodItem = foodItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Error: Food item not found!"));
        
        foodItemRepository.delete(foodItem);
    }

    public List<FoodItem> getFoodItemsByRestaurant(Long restaurantId) {
        System.out.println("Getting food items for restaurant ID: " + restaurantId);
        
        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new RuntimeException("Error: Restaurant not found!"));
        
        System.out.println("Found restaurant: " + restaurant.getName());
        
        List<FoodItem> foodItems = foodItemRepository.findByRestaurantAndIsAvailableTrue(restaurant);
        System.out.println("Found " + foodItems.size() + " food items");
        
        return foodItems;
    }

    public List<FoodItem> getAllFoodItemsByRestaurant(Long restaurantId) {
        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new RuntimeException("Error: Restaurant not found!"));
        
        return foodItemRepository.findByRestaurant(restaurant);
    }

    public FoodItem getFoodItemById(Long itemId) {
        return foodItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Error: Food item not found!"));
    }
}


