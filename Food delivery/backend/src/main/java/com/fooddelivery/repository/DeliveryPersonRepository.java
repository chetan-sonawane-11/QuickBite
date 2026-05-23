package com.fooddelivery.repository;

import com.fooddelivery.entity.DeliveryPerson;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DeliveryPersonRepository extends JpaRepository<DeliveryPerson, Long> {
    Optional<DeliveryPerson> findByEmail(String email);
    Boolean existsByEmail(String email);
    List<DeliveryPerson> findByIsAvailableTrue();
}


