package backend.service;

import backend.entity.OrderItem;
import backend.repository.OrderItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderItemService {

    @Autowired
    private OrderItemRepository repository;

    public OrderItem save(OrderItem item) {
        return repository.save(item);
    }

    public List<OrderItem> getAll() {
        return repository.findAll();
    }
}