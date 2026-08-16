package agriconnect.farmer.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import agriconnect.farmer.entity.Farmer;
import agriconnect.farmer.exception.ResourceNotFoundException;
import agriconnect.farmer.repository.FarmerRepository;

@Service
public class FarmerService {

    @Autowired
    private FarmerRepository repository;

    public Farmer create(Farmer item) {
        return repository.save(item);
    }

    public List<Farmer> findAll() {
        return repository.findAll();
    }

    public Farmer findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Farmer not found with id " + id));
    }

    public Farmer update(Long id, Farmer updated) {
        Farmer existing = findById(id);
        existing.setName(updated.getName());
        existing.setEmail(updated.getEmail());
        existing.setPhone(updated.getPhone());
        existing.setLocation(updated.getLocation());
        return repository.save(existing);
    }

    public void delete(Long id) {
        Farmer existing = findById(id);
        repository.delete(existing);
    }
}
