package agriconnect.market.repository;

import agriconnect.market.entity.MarketPrice;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MarketPriceRepository extends JpaRepository<MarketPrice, Long> {
    java.util.List<MarketPrice> findByCropIgnoreCase(String crop);
    java.util.List<MarketPrice> findByLocationIgnoreCase(String location);
}
