package br.com.solotech.interpretation;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "manuais_tecnicos")
public class TechnicalManual {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 100)
    private String nome;

    @Column(nullable = false)
    private Integer ano;

    @Column(nullable = false)
    private boolean ativo = true;

    @Column(name = "created_at", nullable = false, insertable = false, updatable = false)
    private Instant createdAt;

    protected TechnicalManual() {}

    public Long getId() { return id; }
    public String getNome() { return nome; }
    public Integer getAno() { return ano; }
    public boolean isAtivo() { return ativo; }
    public Instant getCreatedAt() { return createdAt; }
}