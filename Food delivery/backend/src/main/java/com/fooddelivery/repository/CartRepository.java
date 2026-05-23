package com.fooddelivery.repository;

import com.fooddelivery.entity.Cart;
import com.fooddelivery.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {
    List<Cart> findByUser(User user);
    Optional<Cart> findByUserAndFoodItem(User user, com.fooddelivery.entity.FoodItem foodItem);
    void deleteByUser(User user);
}


