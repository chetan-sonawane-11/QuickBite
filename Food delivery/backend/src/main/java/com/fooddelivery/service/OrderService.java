package com.fooddelivery.service;

import com.fooddelivery.entity.*;
import com.fooddelivery.repository.OrderRepository;
import com.fooddelivery.repository.UserRepository;
import com.fooddelivery.repository.DeliveryPersonRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class OrderService {
    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DeliveryPersonRepository deliveryPersonRepository;

    @Autowired
    private CartService cartService;

    public Order checkout(Long userId, String deliveryAddress) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Error: User not found!"));

        List<Cart> cartItems = cartService.getCartItems(userId);
        if (cartItems.isEmpty()) {
            throw new RuntimeException("Error: Cart is empty!");
        }

        // Calculate total amount
        BigDecimal totalAmount = cartItems.stream()
                .map(item -> item.getFoodItem().getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Create order
        String orderNumber = "ORD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        Order order = new Order(orderNumber, user, cartItems.get(0).getFoodItem().getRestaurant(), 
                               totalAmount, deliveryAddress);
        
        // Set estimated delivery time (30 minutes from now for demo)
        order.setEstimatedDeliveryTime(LocalDateTime.now().plusMinutes(30));
        
        // Set delivery coordinates (mock coordinates for demo)
        order.setDeliveryLatitude(18.5204);
        order.setDeliveryLongitude(73.8567);

        Order savedOrder = orderRepository.save(order);

        // Create order items
        for (Cart cartItem : cartItems) {
            OrderItem orderItem = new OrderItem(
                    savedOrder,
                    cartItem.getFoodItem(),
                    cartItem.getQuantity(),
                    cartItem.getFoodItem().getPrice()
            );
            // Note: In a real application, you would save order items here
        }

        // Clear cart after successful checkout
        cartService.clearCart(userId);

        return savedOrder;
    }

    public Order assignDeliveryPerson(Long orderId, Long deliveryPersonId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Error: Order not found!"));

        DeliveryPerson deliveryPerson = deliveryPersonRepository.findById(deliveryPersonId)
                .orElseThrow(() -> new RuntimeException("Error: Delivery person not found!"));

        order.setDeliveryPerson(deliveryPerson);
        order.setStatus(Order.OrderStatus.CONFIRMED);

        return orderRepository.save(order);
    }

    public Order markAsDelivered(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Error: Order not found!"));

        order.setStatus(Order.OrderStatus.DELIVERED);
        return orderRepository.save(order);
    }

    public Order getOrderByOrderNumber(String orderNumber) {
        return orderRepository.findByOrderNumber(orderNumber)
                .orElseThrow(() -> new RuntimeException("Error: Order not found!"));
    }

    public List<Order> getUserOrders(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Error: User not found!"));
        
        return orderRepository.findByUser(user);
    }

    public List<Order> getRestaurantOrders(Long restaurantId) {
        // This would require a restaurant repository method
        // For now, returning empty list
        return List.of();
    }

    public List<Order> getDeliveryPersonOrders(Long deliveryPersonId) {
        DeliveryPerson deliveryPerson = deliveryPersonRepository.findById(deliveryPersonId)
                .orElseThrow(() -> new RuntimeException("Error: Delivery person not found!"));
        
        return orderRepository.findByDeliveryPerson(deliveryPerson);
    }

    public List<Order> getAssignedOrders(Long deliveryPersonId) {
        DeliveryPerson deliveryPerson = deliveryPersonRepository.findById(deliveryPersonId)
                .orElseThrow(() -> new RuntimeException("Error: Delivery person not found!"));
        
        return orderRepository.findByDeliveryPersonAndStatus(deliveryPerson, Order.OrderStatus.OUT_FOR_DELIVERY);
    }
}


