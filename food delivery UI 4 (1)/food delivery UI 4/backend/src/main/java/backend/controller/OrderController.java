package backend.controller;

import backend.entity.Order;
import backend.service.OrderService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins="*")
public class OrderController{

    private final OrderService service;

    public OrderController(OrderService service){
        this.service=service;
    }

    @PostMapping
    public Order placeOrder(@RequestBody Order order){
        return service.saveOrder(order);
    }

    @GetMapping
    public List<Order> getOrders(){
        return service.getAllOrders();
    }

    @GetMapping("/seller/{sellerId}")
    public List<Order> getSellerOrders(
            @PathVariable Long sellerId){

        return service.getSellerOrders(sellerId);
    }

    @GetMapping("/{id}")
    public Order getOrder(
            @PathVariable Long id){

        return service.getOrderById(id);
    }

    @PutMapping("/{id}/status")
    public Order updateStatus(
            @PathVariable Long id,
            @RequestParam String status){

        return service.updateStatus(id,status);
    }

    @DeleteMapping("/{id}")
    public void deleteOrder(
            @PathVariable Long id){

        service.deleteOrder(id);
    }
}