package agriconnect.disease.repository;

import agriconnect.disease.entity.Disease;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DiseaseRepository extends JpaRepository<Disease, Long> {
    java.util.List<Disease> findByCropIgnoreCase(String crop);
}
