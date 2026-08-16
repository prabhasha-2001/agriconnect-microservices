package agriconnect.crop.controller;

import agriconnect.crop.entity.Crop;
import agriconnect.crop.service.CropService;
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
@RequestMapping("/crops")
@Tag(name = "Crop", description = "Crop management endpoints")
@SecurityRequirement(name = "ApiKeyAuth")
public class CropController {

    @Autowired
    private CropService service;

    @Operation(summary = "Create a new crop")
    @PostMapping
    public ResponseEntity<Crop> create(@Valid @RequestBody Crop item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(item));
    }

    @Operation(summary = "Get all crops")
    @GetMapping
    public ResponseEntity<List<Crop>> getAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @Operation(summary = "Get a crop by id")
    @GetMapping("/{id}")
    public ResponseEntity<Crop> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @Operation(summary = "Update a crop")
    @PutMapping("/{id}")
    public ResponseEntity<Crop> update(@PathVariable Long id, @Valid @RequestBody Crop item) {
        return ResponseEntity.ok(service.update(id, item));
    }

    @Operation(summary = "Delete a crop")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Get crops for a specific farmer")
    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<Crop>> getByFarmer(@PathVariable Long farmerId) {
        return ResponseEntity.ok(service.findByFarmerId(farmerId));
    }
}
