package com.fooddelivery.controller;

import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.service.RestaurantService;
import com.fooddelivery.service.FoodItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
@CrossOrigin(origins = "*", maxAge = 3600)
public class RestaurantController {
    @Autowired
    private RestaurantService restaurantService;

    @Autowired
    private FoodItemService foodItemService;

    @GetMapping
    public ResponseEntity<List<Restaurant>> getAllRestaurants(
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String keyword) {
        
        List<Restaurant> restaurants;
        if (location != null || keyword != null) {
            restaurants = restaurantService.searchRestaurants(location, keyword);
        } else {
            restaurants = restaurantService.getAllRestaurants();
        }
        
        return ResponseEntity.ok(restaurants);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Restaurant> getRestaurantById(@PathVariable Long id) {
        try {
            Restaurant restaurant = restaurantService.getRestaurantById(id);
            return ResponseEntity.ok(restaurant);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/{id}/menu")
    public ResponseEntity<?> getRestaurantMenu(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(foodItemService.getFoodItemsByRestaurant(id));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/{id}/menu")
    public ResponseEntity<?> addFoodItem(@PathVariable Long id,
                                       @RequestParam String name,
                                       @RequestParam String description,
                                       @RequestParam BigDecimal price,
                                       @RequestParam String category,
                                       @RequestParam(required = false) String imageUrl) {
        try {
            var foodItem = foodItemService.addFoodItem(id, name, description, price, category, imageUrl);
            return ResponseEntity.ok(foodItem);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/menu/{itemId}")
    public ResponseEntity<?> updateFoodItem(@PathVariable Long itemId,
                                          @RequestParam(required = false) String name,
                                          @RequestParam(required = false) String description,
                                          @RequestParam(required = false) BigDecimal price,
                                          @RequestParam(required = false) String category,
                                          @RequestParam(required = false) Boolean isAvailable,
                                          @RequestParam(required = false) String imageUrl) {
        try {
            var foodItem = foodItemService.updateFoodItem(itemId, name, description, price, category, isAvailable, imageUrl);
            return ResponseEntity.ok(foodItem);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/menu/{itemId}")
    public ResponseEntity<?> deleteFoodItem(@PathVariable Long itemId) {
        try {
            foodItemService.deleteFoodItem(itemId);
            return ResponseEntity.ok("Food item deleted successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/{id}/orders")
    public ResponseEntity<?> getRestaurantOrders(@PathVariable Long id) {
        // This would require implementing getRestaurantOrders in OrderService
        return ResponseEntity.ok("Restaurant orders endpoint - to be implemented");
    }
}


