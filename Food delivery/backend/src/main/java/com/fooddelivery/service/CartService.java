package com.fooddelivery.service;

import com.fooddelivery.entity.Cart;
import com.fooddelivery.entity.FoodItem;
import com.fooddelivery.entity.User;
import com.fooddelivery.repository.CartRepository;
import com.fooddelivery.repository.FoodItemRepository;
import com.fooddelivery.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CartService {
    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FoodItemRepository foodItemRepository;

    public Cart addToCart(Long userId, Long foodItemId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Error: User not found!"));
        
        FoodItem foodItem = foodItemRepository.findById(foodItemId)
                .orElseThrow(() -> new RuntimeException("Error: Food item not found!"));

        if (!foodItem.getIsAvailable()) {
            throw new RuntimeException("Error: Food item is not available!");
        }

        Optional<Cart> existingCartItem = cartRepository.findByUserAndFoodItem(user, foodItem);
        
        if (existingCartItem.isPresent()) {
            Cart cartItem = existingCartItem.get();
            cartItem.setQuantity(cartItem.getQuantity() + 1);
            return cartRepository.save(cartItem);
        } else {
            Cart newCartItem = new Cart(user, foodItem, 1);
            return cartRepository.save(newCartItem);
        }
    }

    public List<Cart> getCartItems(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Error: User not found!"));
        
        return cartRepository.findByUser(user);
    }

    public void removeFromCart(Long userId, Long foodItemId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Error: User not found!"));
        
        FoodItem foodItem = foodItemRepository.findById(foodItemId)
                .orElseThrow(() -> new RuntimeException("Error: Food item not found!"));

        Optional<Cart> cartItem = cartRepository.findByUserAndFoodItem(user, foodItem);
        if (cartItem.isPresent()) {
            cartRepository.delete(cartItem.get());
        }
    }

    public void clearCart(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Error: User not found!"));
        
        cartRepository.deleteByUser(user);
    }

    public Cart updateCartQuantity(Long userId, Long foodItemId, Integer quantity) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Error: User not found!"));
        
        FoodItem foodItem = foodItemRepository.findById(foodItemId)
                .orElseThrow(() -> new RuntimeException("Error: Food item not found!"));

        Cart cartItem = cartRepository.findByUserAndFoodItem(user, foodItem)
                .orElseThrow(() -> new RuntimeException("Error: Item not found in cart!"));

        if (quantity <= 0) {
            cartRepository.delete(cartItem);
            return null;
        }

        cartItem.setQuantity(quantity);
        return cartRepository.save(cartItem);
    }
}


