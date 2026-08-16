package agriconnect.market.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "market_price")
public class MarketPrice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "crop is required")
    private String crop;

    private String market;

    @NotBlank(message = "location is required")
    private String location;

    @NotNull @Positive(message = "pricePerKg must be positive")
    private java.math.BigDecimal pricePerKg;

    private java.time.LocalDate date;


    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCrop() { return crop; }
    public void setCrop(String crop) { this.crop = crop; }
    public String getMarket() { return market; }
    public void setMarket(String market) { this.market = market; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public java.math.BigDecimal getPricePerKg() { return pricePerKg; }
    public void setPricePerKg(java.math.BigDecimal pricePerKg) { this.pricePerKg = pricePerKg; }
    public java.time.LocalDate getDate() { return date; }
    public void setDate(java.time.LocalDate date) { this.date = date; }
}
