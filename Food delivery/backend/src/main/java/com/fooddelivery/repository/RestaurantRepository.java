package com.fooddelivery.repository;

import com.fooddelivery.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
    Optional<Restaurant> findByEmail(String email);
    Boolean existsByEmail(String email);
    
    @Query("SELECT r FROM Restaurant r WHERE r.isActive = true AND " +
           "(:location IS NULL OR LOWER(r.address) LIKE LOWER(CONCAT('%', :location, '%'))) AND " +
           "(:keyword IS NULL OR LOWER(r.name) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<Restaurant> findActiveRestaurantsByLocationAndKeyword(@Param("location") String location, 
                                                              @Param("keyword") String keyword);
}


