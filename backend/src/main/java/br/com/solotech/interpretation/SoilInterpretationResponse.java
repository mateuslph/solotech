package br.com.solotech.interpretation;

import java.math.BigDecimal;
import java.util.List;

public record SoilInterpretationResponse(
        Long analiseId,
        String culturaNome,
        BigDecimal prntUtilizado,
        String phReferencia,

        // Classificações interpretativas
        String classeArgila,
        String classeMateriaOrganica,
        String classeFosforo,
        String classePotassio,

        // Índices calculados
        BigDecimal somaBases,          // Ca + Mg + K (em cmolc/dm³)
        BigDecimal ctcEfetiva,         // SB + Al

        // Recomendações
        BigDecimal necessidadeCalcarioPrnt100, // t/ha (PRNT 100%)
        BigDecimal calcarioRecomendado,        // t/ha (ajustado pelo PRNT)
        BigDecimal recomendacaoN,              // kg/ha
        BigDecimal recomendacaoP2O5,           // kg/ha
        BigDecimal recomendacaoK2O,            // kg/ha

        List<String> observacoesTecnicas
) {}