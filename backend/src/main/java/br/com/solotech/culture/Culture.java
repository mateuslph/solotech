package br.com.solotech.culture;

import jakarta.persistence.*;
import java.util.Objects;

@Entity
@Table(name = "culturas")
public class Culture {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 120)
    private String nome;

    @Column(name = "grupo_cultura", length = 100)
    private String grupoCultura;

    @Column(nullable = false)
    private boolean ativa = true;

    @Column(name = "validada_no_manual", nullable = false)
    private boolean validadaNoManual = false;

    @Column(name = "referencia_manual", length = 120)
    private String referenciaManual;

    protected Culture() {
        // Construtor padrão exigido pelo JPA
    }

    public Culture(String nome, String grupoCultura, boolean ativa, boolean validadaNoManual, String referenciaManual) {
        this.nome = nome;
        this.grupoCultura = grupoCultura;
        this.ativa = ativa;
        this.validadaNoManual = validadaNoManual;
        this.referenciaManual = referenciaManual;
    }

    public Long getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getGrupoCultura() {
        return grupoCultura;
    }

    public void setGrupoCultura(String grupoCultura) {
        this.grupoCultura = grupoCultura;
    }

    public boolean isAtiva() {
        return ativa;
    }

    public void setAtiva(boolean ativa) {
        this.ativa = ativa;
    }

    public boolean isValidadaNoManual() {
        return validadaNoManual;
    }

    public void setValidadaNoManual(boolean validadaNoManual) {
        this.validadaNoManual = validadaNoManual;
    }

    public String getReferenciaManual() {
        return referenciaManual;
    }

    public void setReferenciaManual(String referenciaManual) {
        this.referenciaManual = referenciaManual;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Culture culture = (Culture) o;
        return Objects.equals(id, culture.id) && Objects.equals(nome, culture.nome);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, nome);
    }
}