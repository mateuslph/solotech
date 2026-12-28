package br.com.solotech.interpretation;

import jakarta.persistence.*;

@Entity
@Table(name = "manuais_tecnicos")
public class TechnicalManual {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 100)
    private String nome; // ex.: "CQFS-RS/SC 2016"

    @Column(nullable = false)
    private Integer ano;

    @Column(nullable = false)
    private boolean ativo = true;

    protected TechnicalManual() {}

    public Long getId() { return id; }
    public String getNome() { return nome; }
    public Integer getAno() { return ano; }
    public boolean isAtivo() { return ativo; }
}