package br.com.solotech.soilanalysis;

import br.com.solotech.culture.Culture;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.Objects;

@Entity
@Table(name = "analises_solo")
public class SoilAnalysis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "cultura_id", nullable = false)
    private Culture cultura;

    @Column(length = 120)
    private String produtor;

    @Column(length = 120)
    private String propriedade;

    @Column(length = 80)
    private String talhao;

    @Column(name = "data_coleta")
    private LocalDate dataColeta;

    @Column(length = 120)
    private String laboratorio;

    @Column(length = 500)
    private String observacoes;

    @Column(name = "ph_agua", nullable = false, precision = 4, scale = 2)
    private BigDecimal phAgua;

    @Column(name = "indice_smp", nullable = false, precision = 4, scale = 2)
    private BigDecimal indiceSmp;

    @Column(name = "materia_organica", nullable = false, precision = 5, scale = 2)
    private BigDecimal materiaOrganica;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal argila;

    @Column(name = "fosforo_p", nullable = false, precision = 8, scale = 2)
    private BigDecimal fosforoP;

    @Column(name = "potassio_k", nullable = false, precision = 8, scale = 2)
    private BigDecimal potassioK;

    @Column(name = "calcio_ca", nullable = false, precision = 6, scale = 2)
    private BigDecimal calcioCa;

    @Column(name = "magnesio_mg", nullable = false, precision = 6, scale = 2)
    private BigDecimal magnesioMg;

    @Column(name = "aluminio_al", nullable = false, precision = 6, scale = 2)
    private BigDecimal aluminioAl;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected SoilAnalysis() {
        // Construtor padrão exigido pelo JPA
    }

    public SoilAnalysis(
            Culture cultura,
            String produtor,
            String propriedade,
            String talhao,
            LocalDate dataColeta,
            String laboratorio,
            String observacoes,
            BigDecimal phAgua,
            BigDecimal indiceSmp,
            BigDecimal materiaOrganica,
            BigDecimal argila,
            BigDecimal fosforoP,
            BigDecimal potassioK,
            BigDecimal calcioCa,
            BigDecimal magnesioMg,
            BigDecimal aluminioAl
    ) {
        this.cultura = cultura;
        this.produtor = produtor;
        this.propriedade = propriedade;
        this.talhao = talhao;
        this.dataColeta = dataColeta;
        this.laboratorio = laboratorio;
        this.observacoes = observacoes;
        this.phAgua = phAgua;
        this.indiceSmp = indiceSmp;
        this.materiaOrganica = materiaOrganica;
        this.argila = argila;
        this.fosforoP = fosforoP;
        this.potassioK = potassioK;
        this.calcioCa = calcioCa;
        this.magnesioMg = magnesioMg;
        this.aluminioAl = aluminioAl;
    }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        this.updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public Culture getCultura() { return cultura; }
    public void setCultura(Culture cultura) { this.cultura = cultura; }
    public String getProdutor() { return produtor; }
    public void setProdutor(String produtor) { this.produtor = produtor; }
    public String getPropriedade() { return propriedade; }
    public void setPropriedade(String propriedade) { this.propriedade = propriedade; }
    public String getTalhao() { return talhao; }
    public void setTalhao(String talhao) { this.talhao = talhao; }
    public LocalDate getDataColeta() { return dataColeta; }
    public void setDataColeta(LocalDate dataColeta) { this.dataColeta = dataColeta; }
    public String getLaboratorio() { return laboratorio; }
    public void setLaboratorio(String laboratorio) { this.laboratorio = laboratorio; }
    public String getObservacoes() { return observacoes; }
    public void setObservacoes(String observacoes) { this.observacoes = observacoes; }
    public BigDecimal getPhAgua() { return phAgua; }
    public void setPhAgua(BigDecimal phAgua) { this.phAgua = phAgua; }
    public BigDecimal getIndiceSmp() { return indiceSmp; }
    public void setIndiceSmp(BigDecimal indiceSmp) { this.indiceSmp = indiceSmp; }
    public BigDecimal getMateriaOrganica() { return materiaOrganica; }
    public void setMateriaOrganica(BigDecimal materiaOrganica) { this.materiaOrganica = materiaOrganica; }
    public BigDecimal getArgila() { return argila; }
    public void setArgila(BigDecimal argila) { this.argila = argila; }
    public BigDecimal getFosforoP() { return fosforoP; }
    public void setFosforoP(BigDecimal fosforoP) { this.fosforoP = fosforoP; }
    public BigDecimal getPotassioK() { return potassioK; }
    public void setPotassioK(BigDecimal potassioK) { this.potassioK = potassioK; }
    public BigDecimal getCalcioCa() { return calcioCa; }
    public void setCalcioCa(BigDecimal calcioCa) { this.calcioCa = calcioCa; }
    public BigDecimal getMagnesioMg() { return magnesioMg; }
    public void setMagnesioMg(BigDecimal magnesioMg) { this.magnesioMg = magnesioMg; }
    public BigDecimal getAluminioAl() { return aluminioAl; }
    public void setAluminioAl(BigDecimal aluminioAl) { this.aluminioAl = aluminioAl; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        SoilAnalysis that = (SoilAnalysis) o;
        return Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}