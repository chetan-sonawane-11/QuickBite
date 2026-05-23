package com.fooddelivery.service;

import com.fooddelivery.dto.DeliveryPersonRegistrationRequest;
import com.fooddelivery.dto.LoginRequest;
import com.fooddelivery.entity.DeliveryPerson;
import com.fooddelivery.repository.DeliveryPersonRepository;
import com.fooddelivery.security.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DeliveryPersonService {
    @Autowired
    private DeliveryPersonRepository deliveryPersonRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public DeliveryPerson registerDeliveryPerson(DeliveryPersonRegistrationRequest request) {
        if (deliveryPersonRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Error: Email is already taken!");
        }

        DeliveryPerson deliveryPerson = new DeliveryPerson(
                request.getName(),
                request.getEmail(),
                passwordEncoder.encode(request.getPassword()),
                request.getPhone()
        );

        return deliveryPersonRepository.save(deliveryPerson);
    }

    public UserPrincipal authenticateDeliveryPerson(LoginRequest loginRequest) {
        Optional<DeliveryPerson> deliveryPersonOptional = deliveryPersonRepository.findByEmail(loginRequest.getEmail());
        
        if (deliveryPersonOptional.isEmpty()) {
            throw new RuntimeException("Error: Delivery person not found!");
        }

        DeliveryPerson deliveryPerson = deliveryPersonOptional.get();
        
        if (!passwordEncoder.matches(loginRequest.getPassword(), deliveryPerson.getPassword())) {
            throw new RuntimeException("Error: Invalid password!");
        }

        return UserPrincipal.create(deliveryPerson);
    }

    public DeliveryPerson updateLocation(Long id, Double latitude, Double longitude) {
        DeliveryPerson deliveryPerson = deliveryPersonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Error: Delivery person not found!"));
        
        deliveryPerson.setCurrentLatitude(latitude);
        deliveryPerson.setCurrentLongitude(longitude);
        
        return deliveryPersonRepository.save(deliveryPerson);
    }

    public List<DeliveryPerson> getAvailableDeliveryPersons() {
        return deliveryPersonRepository.findByIsAvailableTrue();
    }

    public DeliveryPerson getDeliveryPersonById(Long id) {
        return deliveryPersonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Error: Delivery person not found!"));
    }
}


