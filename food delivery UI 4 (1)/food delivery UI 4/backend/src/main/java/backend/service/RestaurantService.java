package backend.service;
import backend.entity.Food;
import backend.entity.Restaurant;
import backend.repository.FoodRepository;
import backend.repository.RestaurantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class RestaurantService {

    @Autowired
    private RestaurantRepository repository;

    @Autowired
    private FoodRepository foodRepository;

    @Autowired
    private OrderService orderService;

    public List<Restaurant> getRestaurants(
            Double rating,
            String deliveryTime,
            Boolean pureVeg,
            Boolean offer,
            String cuisine
    ) {
        if (rating != null) {
            return repository.findByRatingGreaterThanEqual(rating);
        }

        if (deliveryTime != null) {
            return repository.findByDeliveryTimeLessThanEqual(deliveryTime);
        }

        if (Boolean.TRUE.equals(pureVeg)) {
            return repository.findByPureVegTrue();
        }

        if (Boolean.TRUE.equals(offer)) {
            return repository.findByOfferTrue();
        }

        if (cuisine != null && !cuisine.isBlank()) {
            return repository.findByCuisineContainingIgnoreCase(cuisine);
        }

        return repository.findAll();
    }

    public Restaurant getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));
    }

    public Restaurant create(Restaurant restaurant) {
        return repository.save(restaurant);
    }

    public Restaurant update(Long id, Restaurant restaurant) {
        Restaurant existing = getById(id);

        existing.setName(restaurant.getName());
        existing.setRating(restaurant.getRating());
        existing.setCuisine(restaurant.getCuisine());
        existing.setDeliveryTime(restaurant.getDeliveryTime());
        existing.setImage(restaurant.getImage());
        existing.setAddress(restaurant.getAddress());
        existing.setPureVeg(restaurant.getPureVeg());
        existing.setOffer(restaurant.getOffer());

        if (restaurant.getSeller() != null) {
            existing.setSeller(restaurant.getSeller());
        }

        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {

        orderService.deleteRestaurantOrders(id);

        List<Food> foods = foodRepository.findByRestaurantId(id);

        foodRepository.deleteAll(foods);

        repository.deleteById(id);
    }

    public List<Restaurant> getSellerRestaurants(Long sellerId) {
        return repository.findBySeller_Id(sellerId);
    }

    public List<String> getCuisines() {
        return repository.findAll()
                .stream()
                .map(Restaurant::getCuisine)
                .filter(c -> c != null && !c.isBlank())
                .distinct()
                .toList();
    }
}