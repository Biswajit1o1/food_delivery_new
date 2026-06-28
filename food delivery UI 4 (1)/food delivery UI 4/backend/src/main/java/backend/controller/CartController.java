package backend.controller;

import backend.entity.Cart;
import backend.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    @Autowired
    private CartService cartService;

    @PostMapping
    public Cart addToCart(@RequestBody Cart cart) {
        return cartService.addToCart(cart);
    }

    @GetMapping("/user/{userId}")
    public List<Cart> getCartItems(@PathVariable Long userId) {
        return cartService.getCartItemsByUser(userId);
    }

    @PutMapping("/{id}")
    public Cart updateQuantity(
            @PathVariable Long id,
            @RequestParam Integer quantity) {

        return cartService.updateQuantity(id, quantity);
    }

    @DeleteMapping("/{id}")
    public void deleteCartItem(@PathVariable Long id) {
        cartService.deleteItem(id);
    }
}