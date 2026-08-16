package agriconnect.disease.service;

import agriconnect.disease.entity.Disease;
import agriconnect.disease.exception.ResourceNotFoundException;
import agriconnect.disease.repository.DiseaseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DiseaseService {

    @Autowired
    private DiseaseRepository repository;

    public Disease create(Disease item) {
        return repository.save(item);
    }

    public List<Disease> findAll() {
        return repository.findAll();
    }

    public Disease findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Disease not found with id " + id));
    }

    public Disease update(Long id, Disease updated) {
        Disease existing = findById(id);
        existing.setName(updated.getName());
        existing.setCrop(updated.getCrop());
        existing.setSymptoms(updated.getSymptoms());
        existing.setCauses(updated.getCauses());
        existing.setTreatment(updated.getTreatment());
        existing.setPrevention(updated.getPrevention());
        return repository.save(existing);
    }

    public void delete(Long id) {
        Disease existing = findById(id);
        repository.delete(existing);
    }

    public List<Disease> findByCrop(String crop) {
        return repository.findByCropIgnoreCase(crop);
    }
}
