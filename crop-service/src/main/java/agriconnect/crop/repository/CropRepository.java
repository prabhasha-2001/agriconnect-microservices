package agriconnect.crop.repository;

import agriconnect.crop.entity.Crop;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CropRepository extends JpaRepository<Crop, Long> {
    java.util.List<Crop> findByFarmerId(Long farmerId);
}
