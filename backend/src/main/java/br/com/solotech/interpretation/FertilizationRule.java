package br.com.solotech.interpretation;

import br.com.solotech.culture.Culture;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(
        name = "regras_adubacao",
        uniqueConstraints = @UniqueConstraint(
                name = "uk_regra_manual_cultura",
                columnNames = {"manual_id", "cultura_id", "nutriente", "classe_solo"}
        )
)
public class FertilizationRule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "manual_id", nullable = false)
    private TechnicalManual manual;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "cultura_id", nullable = false)
    private Culture cultura;

    @Column(nullable = false, length = 10)
    private String nutriente; // "N", "P2O5" ou "K2O"

    @Column(name = "classe_solo", nullable = false, length = 20)
    private String classeSolo; // "Muito Baixo", "Baixo", "Médio", "Alto", "Muito Alto"

    @Column(name = "dose_kg_ha", nullable = false, precision = 6, scale = 2)
    private BigDecimal doseKgHa;

    protected FertilizationRule() {}

    public Long getId() { return id; }
    public TechnicalManual getManual() { return manual; }
    public Culture getCultura() { return cultura; }
    public String getNutriente() { return nutriente; }
    public String getClasseSolo() { return classeSolo; }
    public BigDecimal getDoseKgHa() { return doseKgHa; }
}