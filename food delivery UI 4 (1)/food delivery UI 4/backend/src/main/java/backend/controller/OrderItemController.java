package backend.controller;

import backend.entity.OrderItem;
import backend.service.OrderItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/order-items")
@CrossOrigin(origins = "*")
public class OrderItemController {

    @Autowired
    private OrderItemService service;

    @PostMapping
    public OrderItem create(@RequestBody OrderItem item) {
        return service.save(item);
    }

    @GetMapping
    public List<OrderItem> getAll() {
        return service.getAll();
    }
}