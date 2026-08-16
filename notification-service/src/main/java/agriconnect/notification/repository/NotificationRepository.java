package agriconnect.notification.repository;

import agriconnect.notification.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    java.util.List<Notification> findByFarmerId(Long farmerId);
}
