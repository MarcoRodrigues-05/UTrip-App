package UTrip.UTrip.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import UTrip.UTrip.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByEmailAndPassword(String email, String password);

    boolean existsByEmail(String email);
}
