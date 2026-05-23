package com.fooddelivery.controller;

import com.fooddelivery.entity.DeliveryPerson;
import com.fooddelivery.entity.Order;
import com.fooddelivery.service.DeliveryPersonService;
import com.fooddelivery.service.OrderService;
import com.fooddelivery.security.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/delivery")
@CrossOrigin(origins = "*", maxAge = 3600)
public class DeliveryController {
    @Autowired
    private DeliveryPersonService deliveryPersonService;

    @Autowired
    private OrderService orderService;

    @PutMapping("/{id}/location")
    public ResponseEntity<?> updateLocation(@PathVariable Long id,
                                          @RequestParam Double latitude,
                                          @RequestParam Double longitude) {
        try {
            DeliveryPerson deliveryPerson = deliveryPersonService.updateLocation(id, latitude, longitude);
            return ResponseEntity.ok(deliveryPerson);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/{id}/orders")
    public ResponseEntity<?> getAssignedOrders(@PathVariable Long id) {
        try {
            List<Order> orders = orderService.getAssignedOrders(id);
            return ResponseEntity.ok(orders);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/available")
    public ResponseEntity<?> getAvailableDeliveryPersons() {
        try {
            List<DeliveryPerson> deliveryPersons = deliveryPersonService.getAvailableDeliveryPersons();
            return ResponseEntity.ok(deliveryPersons);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}


