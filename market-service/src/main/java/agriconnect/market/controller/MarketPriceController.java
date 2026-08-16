package agriconnect.market.controller;

import agriconnect.market.entity.MarketPrice;
import agriconnect.market.service.MarketPriceService;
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
@RequestMapping("/market-prices")
@Tag(name = "MarketPrice", description = "MarketPrice management endpoints")
@SecurityRequirement(name = "ApiKeyAuth")
public class MarketPriceController {

    @Autowired
    private MarketPriceService service;

    @Operation(summary = "Create a new marketprice")
    @PostMapping
    public ResponseEntity<MarketPrice> create(@Valid @RequestBody MarketPrice item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(item));
    }

    @Operation(summary = "Get all market-prices")
    @GetMapping
    public ResponseEntity<List<MarketPrice>> getAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @Operation(summary = "Get a marketprice by id")
    @GetMapping("/{id}")
    public ResponseEntity<MarketPrice> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @Operation(summary = "Update a marketprice")
    @PutMapping("/{id}")
    public ResponseEntity<MarketPrice> update(@PathVariable Long id, @Valid @RequestBody MarketPrice item) {
        return ResponseEntity.ok(service.update(id, item));
    }

    @Operation(summary = "Delete a marketprice")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Get market-prices for a specific crop name")
    @GetMapping("/crop/{cropName}")
    public ResponseEntity<List<MarketPrice>> getByCrop(@PathVariable String cropName) {
        return ResponseEntity.ok(service.findByCrop(cropName));
    }

    @Operation(summary = "Get market-prices for a specific location")
    @GetMapping("/location/{location}")
    public ResponseEntity<List<MarketPrice>> getByLocation(@PathVariable String location) {
        return ResponseEntity.ok(service.findByLocation(location));
    }
}
