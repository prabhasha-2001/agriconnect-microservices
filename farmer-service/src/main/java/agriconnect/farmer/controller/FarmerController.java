package agriconnect.farmer.controller;

import agriconnect.farmer.entity.Farmer;
import agriconnect.farmer.service.FarmerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/farmers")
@Tag(name = "Farmer", description = "Farmer management endpoints")
@SecurityRequirement(name = "ApiKeyAuth")
public class FarmerController {

    @Autowired
    private FarmerService service;

    @Operation(summary = "Create a new farmer")
    @PostMapping
    public ResponseEntity<Farmer> create(@Valid @RequestBody Farmer item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(item));
    }

    @Operation(summary = "Get all farmers")
    @GetMapping
    public ResponseEntity<List<Farmer>> getAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @Operation(summary = "Get a farmer by id")
    @GetMapping("/{id}")
    public ResponseEntity<Farmer> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @Operation(summary = "Update a farmer")
    @PutMapping("/{id}")
    public ResponseEntity<Farmer> update(@PathVariable Long id, @Valid @RequestBody Farmer item) {
        return ResponseEntity.ok(service.update(id, item));
    }

    @Operation(summary = "Delete a farmer")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
