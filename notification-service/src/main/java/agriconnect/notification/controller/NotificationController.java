package agriconnect.notification.controller;

import agriconnect.notification.entity.Notification;
import agriconnect.notification.service.NotificationService;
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
@RequestMapping("/notifications")
@Tag(name = "Notification", description = "Notification management endpoints")
@SecurityRequirement(name = "ApiKeyAuth")
public class NotificationController {

    @Autowired
    private NotificationService service;

    @Operation(summary = "Create a new notification")
    @PostMapping
    public ResponseEntity<Notification> create(@Valid @RequestBody Notification item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(item));
    }

    @Operation(summary = "Get all notifications")
    @GetMapping
    public ResponseEntity<List<Notification>> getAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @Operation(summary = "Get a notification by id")
    @GetMapping("/{id}")
    public ResponseEntity<Notification> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @Operation(summary = "Update a notification")
    @PutMapping("/{id}")
    public ResponseEntity<Notification> update(@PathVariable Long id, @Valid @RequestBody Notification item) {
        return ResponseEntity.ok(service.update(id, item));
    }

    @Operation(summary = "Delete a notification")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Get notifications for a specific farmer")
    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<Notification>> getByFarmer(@PathVariable Long farmerId) {
        return ResponseEntity.ok(service.findByFarmerId(farmerId));
    }

    @Operation(summary = "Mark a notification as read")
    @PutMapping("/{id}/read")
    public ResponseEntity<Notification> markAsRead(@PathVariable Long id) {
        return ResponseEntity.ok(service.markAsRead(id));
    }
}
