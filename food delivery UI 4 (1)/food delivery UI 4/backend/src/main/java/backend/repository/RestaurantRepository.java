package backend.repository;

import backend.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RestaurantRepository
        extends JpaRepository<Restaurant, Long> {

    List<Restaurant> findByRatingGreaterThanEqual(
            Double rating
    );

    List<Restaurant> findByDeliveryTimeLessThanEqual(
            String deliveryTime
    );

    // Seller's restaurants
    List<Restaurant> findBySeller_Id(Long sellerId);

    List<Restaurant> findByPureVegTrue();

    List<Restaurant> findByOfferTrue();

    List<Restaurant> findByCuisineContainingIgnoreCase(
            String cuisine
    );
}