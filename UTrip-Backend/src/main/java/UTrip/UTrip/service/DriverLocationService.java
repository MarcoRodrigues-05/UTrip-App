package UTrip.UTrip.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import UTrip.UTrip.dto.DriverLocationDto;
import UTrip.UTrip.entity.User;
import UTrip.UTrip.repository.UserRepository;

@Service
public class DriverLocationService {

    private final UserRepository userRepository;

    public DriverLocationService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<DriverLocationDto> getAllDrivers() {
        // Aqui pegamos todos os usuários com role DRIVER
        // Para simplificar, vamos simular coordenadas fixas
        return userRepository.findAll()
                .stream()
                .filter(u -> u.getRole() == UTrip.UTrip.entity.Role.ROLE_DRIVER)
                .map(u -> new DriverLocationDto(
                        u.getName(),
                        -19.456 + Math.random() * 0.01, // simulação latitude
                        -44.246 + Math.random() * 0.01  // simulação longitude
                ))
                .collect(Collectors.toList());
    }
}
