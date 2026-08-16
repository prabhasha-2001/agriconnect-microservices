package agriconnect.disease.controller;

import agriconnect.disease.entity.Disease;
import agriconnect.disease.service.DiseaseService;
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
@RequestMapping("/diseases")
@Tag(name = "Disease", description = "Disease management endpoints")
@SecurityRequirement(name = "ApiKeyAuth")
public class DiseaseController {

    @Autowired
    private DiseaseService service;

    @Operation(summary = "Create a new disease")
    @PostMapping
    public ResponseEntity<Disease> create(@Valid @RequestBody Disease item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(item));
    }

    @Operation(summary = "Get all diseases")
    @GetMapping
    public ResponseEntity<List<Disease>> getAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @Operation(summary = "Get a disease by id")
    @GetMapping("/{id}")
    public ResponseEntity<Disease> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @Operation(summary = "Update a disease")
    @PutMapping("/{id}")
    public ResponseEntity<Disease> update(@PathVariable Long id, @Valid @RequestBody Disease item) {
        return ResponseEntity.ok(service.update(id, item));
    }

    @Operation(summary = "Delete a disease")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Get diseases for a specific crop name")
    @GetMapping("/crop/{cropName}")
    public ResponseEntity<List<Disease>> getByCrop(@PathVariable String cropName) {
        return ResponseEntity.ok(service.findByCrop(cropName));
    }
}
