package UTrip.UTrip.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import UTrip.UTrip.entity.User;
import UTrip.UTrip.repository.UserRepository;

@RestController
@RequestMapping("/auth")
public class AuthController {

    // LOGIN
    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public User login(@RequestBody User loginData) {
        return userRepository
                .findByEmailAndPassword(
                        loginData.getEmail(),
                        loginData.getPassword()
                )
                .orElseThrow(() -> new RuntimeException("Login inválido"));
    }

    // CADASTRO
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email já cadastrado");
        }

        return userRepository.save(user);
    }
}
