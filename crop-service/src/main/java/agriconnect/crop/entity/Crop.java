package agriconnect.crop.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "crop")
public class Crop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "farmerId is required")
    private Long farmerId;

    @NotBlank(message = "name is required")
    private String name;

    private String variety;

    private java.time.LocalDate plantingDate;

    @Positive(message = "fieldSize must be positive")
    private java.math.BigDecimal fieldSize;

    private String status;


    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getFarmerId() { return farmerId; }
    public void setFarmerId(Long farmerId) { this.farmerId = farmerId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getVariety() { return variety; }
    public void setVariety(String variety) { this.variety = variety; }
    public java.time.LocalDate getPlantingDate() { return plantingDate; }
    public void setPlantingDate(java.time.LocalDate plantingDate) { this.plantingDate = plantingDate; }
    public java.math.BigDecimal getFieldSize() { return fieldSize; }
    public void setFieldSize(java.math.BigDecimal fieldSize) { this.fieldSize = fieldSize; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
