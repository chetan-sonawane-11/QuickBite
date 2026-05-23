package com.fooddelivery.controller;

import com.fooddelivery.entity.Cart;
import com.fooddelivery.service.CartService;
import com.fooddelivery.security.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*", maxAge = 3600)
public class CartController {
    @Autowired
    private CartService cartService;

    @PostMapping("/add/{foodItemId}")
    public ResponseEntity<?> addToCart(@PathVariable Long foodItemId, Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            Cart cartItem = cartService.addToCart(userPrincipal.getId(), foodItemId);
            return ResponseEntity.ok(cartItem);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<?> getCart(Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            List<Cart> cartItems = cartService.getCartItems(userPrincipal.getId());
            return ResponseEntity.ok(cartItems);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/remove/{foodItemId}")
    public ResponseEntity<?> removeFromCart(@PathVariable Long foodItemId, Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            cartService.removeFromCart(userPrincipal.getId(), foodItemId);
            return ResponseEntity.ok("Item removed from cart successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/update/{foodItemId}")
    public ResponseEntity<?> updateCartQuantity(@PathVariable Long foodItemId, 
                                               @RequestParam Integer quantity, 
                                               Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            Cart cartItem = cartService.updateCartQuantity(userPrincipal.getId(), foodItemId, quantity);
            return ResponseEntity.ok(cartItem);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/clear")
    public ResponseEntity<?> clearCart(Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            cartService.clearCart(userPrincipal.getId());
            return ResponseEntity.ok("Cart cleared successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}


