package UTrip.UTrip.dto;

import UTrip.UTrip.entity.Role;

public record LoginResponseDto(
    String name,
    String email,
    Role role
){}
