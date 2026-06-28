package backend.service;

import backend.entity.Order;
import backend.entity.OrderItem;
import backend.repository.OrderRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderService{

    private final OrderRepository repository;

    public OrderService(OrderRepository repository){
        this.repository=repository;
    }

    public Order saveOrder(Order order){
        if(order.getOrderDate()==null){
            order.setOrderDate(LocalDateTime.now());
        }
        if(order.getStatus()==null){
            order.setStatus("PLACED");
        }
        if(order.getItems()!=null){
            for(OrderItem item:order.getItems()){
                item.setOrder(order);
            }
        }
        return repository.save(order);
    }

    public List<Order> getAllOrders(){
        return repository.findAll();
    }

    public List<Order> getSellerOrders(Long sellerId){
        return repository.findByRestaurantSellerId(sellerId);
    }

    public List<Order> getRestaurantOrders(Long restaurantId){
        return repository.findByRestaurantId(restaurantId);
    }

    public Order getOrderById(Long id){
        return repository.findById(id)
                .orElseThrow(()->new RuntimeException("Order not found"));
    }

    public Order updateStatus(Long id,String status){
        Order order=getOrderById(id);
        order.setStatus(status);
        return repository.save(order);
    }

    public void deleteOrder(Long id){
        repository.deleteById(id);
    }

    public void deleteRestaurantOrders(Long restaurantId){
        List<Order> orders=repository.findByRestaurantId(restaurantId);
        repository.deleteAll(orders);
    }
}