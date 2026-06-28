package backend.repository;

import backend.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order,Long>{

    List<Order> findByRestaurantSellerId(Long sellerId);
    List<Order> findByRestaurantId(Long restaurantId);

}