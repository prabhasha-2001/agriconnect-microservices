package agriconnect.notification.service;

import agriconnect.notification.entity.Notification;
import agriconnect.notification.exception.ResourceNotFoundException;
import agriconnect.notification.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository repository;

    public Notification create(Notification item) {
        return repository.save(item);
    }

    public List<Notification> findAll() {
        return repository.findAll();
    }

    public Notification findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found with id " + id));
    }

    public Notification update(Long id, Notification updated) {
        Notification existing = findById(id);
        existing.setFarmerId(updated.getFarmerId());
        existing.setTitle(updated.getTitle());
        existing.setMessage(updated.getMessage());
        existing.setType(updated.getType());
        existing.setIsRead(updated.getIsRead());
        return repository.save(existing);
    }

    public void delete(Long id) {
        Notification existing = findById(id);
        repository.delete(existing);
    }

    public List<Notification> findByFarmerId(Long farmerId) {
        return repository.findByFarmerId(farmerId);
    }

    public Notification markAsRead(Long id) {
        Notification existing = findById(id);
        existing.setIsRead(true);
        return repository.save(existing);
    }
}
