package agriconnect.crop.service;

import agriconnect.crop.entity.Crop;
import agriconnect.crop.exception.ResourceNotFoundException;
import agriconnect.crop.repository.CropRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CropService {

    @Autowired
    private CropRepository repository;

    public Crop create(Crop item) {
        return repository.save(item);
    }

    public List<Crop> findAll() {
        return repository.findAll();
    }

    public Crop findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Crop not found with id " + id));
    }

    public Crop update(Long id, Crop updated) {
        Crop existing = findById(id);
        existing.setFarmerId(updated.getFarmerId());
        existing.setName(updated.getName());
        existing.setVariety(updated.getVariety());
        existing.setPlantingDate(updated.getPlantingDate());
        existing.setFieldSize(updated.getFieldSize());
        existing.setStatus(updated.getStatus());
        return repository.save(existing);
    }

    public void delete(Long id) {
        Crop existing = findById(id);
        repository.delete(existing);
    }

    public List<Crop> findByFarmerId(Long farmerId) {
        return repository.findByFarmerId(farmerId);
    }
}
