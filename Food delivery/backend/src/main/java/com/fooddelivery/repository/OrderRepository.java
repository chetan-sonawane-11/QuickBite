package com.fooddelivery.repository;

import com.fooddelivery.entity.Order;
import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.entity.DeliveryPerson;
import com.fooddelivery.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    Optional<Order> findByOrderNumber(String orderNumber);
    List<Order> findByUser(User user);
    List<Order> findByRestaurant(Restaurant restaurant);
    List<Order> findByDeliveryPerson(DeliveryPerson deliveryPerson);
    List<Order> findByDeliveryPersonAndStatus(DeliveryPerson deliveryPerson, Order.OrderStatus status);
}


