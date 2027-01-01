package br.com.solotech.interpretation;

import java.math.BigDecimal;

public record CommercialFertilizersResponse(
        BigDecimal ureiaKgHa,           // 45% N (considerando N total)
        BigDecimal mapKgHa,             // 11-52-00 (52% P2O5)
        BigDecimal nFornecidoPeloMap,   // 11% do MAP
        BigDecimal ureiaDescontandoMap, // Ureia após descontar o N do MAP
        BigDecimal sfsKgHa,             // Superfosfato Simples (18% P2O5)
        BigDecimal kclKgHa              // Cloreto de Potássio (60% K2O)
) {}