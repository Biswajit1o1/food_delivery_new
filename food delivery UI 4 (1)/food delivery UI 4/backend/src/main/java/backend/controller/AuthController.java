package backend.controller;

import backend.dto.LoginRequest;
import backend.dto.RegisterRequest;
import backend.entity.User;
import backend.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request) {

        // Email validation
        if (request.getEmail() != null &&
                !request.getEmail().isBlank() &&
                userRepository.findByEmail(request.getEmail()).isPresent()) {

            return "Email already exists";
        }

        // Mobile validation
        if (request.getMobile() != null &&
                !request.getMobile().isBlank() &&
                userRepository.findByMobile(request.getMobile()).isPresent()) {

            return "Mobile already exists";
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setMobile(request.getMobile());
        user.setPassword(request.getPassword());

        String role = request.getRole();

        if (role == null || role.isBlank()) {
            role = "BUYER";
        }

        user.setRole(role.toUpperCase());

        userRepository.save(user);

        return "SUCCESS";
    }

    @PostMapping("/login")
    public User login(@RequestBody LoginRequest request) {

        Optional<User> userOptional;

        String identifier = request.getIdentifier();

        if (identifier == null || identifier.isBlank()) {
            return null;
        }

        if (identifier.contains("@")) {
            userOptional = userRepository.findByEmail(identifier);
        } else {
            userOptional = userRepository.findByMobile(identifier);
        }

        if (userOptional.isPresent()) {

            User user = userOptional.get();

            if (user.getPassword().equals(request.getPassword())) {

                // Never send password to frontend
                user.setPassword(null);

                return user;
            }
        }

        return null;
    }

    @GetMapping("/users")
    public Iterable<User> getAllUsers() {
        return userRepository.findAll();
    }
}