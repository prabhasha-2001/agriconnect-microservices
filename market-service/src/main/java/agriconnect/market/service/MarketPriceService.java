package agriconnect.market.service;

import agriconnect.market.entity.MarketPrice;
import agriconnect.market.exception.ResourceNotFoundException;
import agriconnect.market.repository.MarketPriceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarketPriceService {

    @Autowired
    private MarketPriceRepository repository;

    public MarketPrice create(MarketPrice item) {
        return repository.save(item);
    }

    public List<MarketPrice> findAll() {
        return repository.findAll();
    }

    public MarketPrice findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("MarketPrice not found with id " + id));
    }

    public MarketPrice update(Long id, MarketPrice updated) {
        MarketPrice existing = findById(id);
        existing.setCrop(updated.getCrop());
        existing.setMarket(updated.getMarket());
        existing.setLocation(updated.getLocation());
        existing.setPricePerKg(updated.getPricePerKg());
        existing.setDate(updated.getDate());
        return repository.save(existing);
    }

    public void delete(Long id) {
        MarketPrice existing = findById(id);
        repository.delete(existing);
    }

    public List<MarketPrice> findByCrop(String crop) {
        return repository.findByCropIgnoreCase(crop);
    }

    public List<MarketPrice> findByLocation(String location) {
        return repository.findByLocationIgnoreCase(location);
    }
}
