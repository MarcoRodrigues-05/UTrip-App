package UTrip.UTrip.controller;

import org.springframework.web.bind.annotation.*;
import UTrip.UTrip.entity.DriverLocation;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/driver")
public class DriverController {

    // Alteração: lista em memória para teste rápido
    private List<DriverLocation> locations = new ArrayList<>();

    @PostMapping("/location")
    public void updateLocation(@RequestBody DriverLocation loc) {
        // Substituir ou atualizar a localização do mesmo driver
        locations.removeIf(l -> l.getDriverId().equals(loc.getDriverId()));
        locations.add(loc);
    }

    @GetMapping("/locations")
    public List<DriverLocation> getLocations() {
        return locations;
    }
}
