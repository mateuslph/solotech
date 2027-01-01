package br.com.solotech.interpretation;

import java.math.BigDecimal;
import java.util.List;

public record SoilInterpretationResponse(
        Long analiseId,
        String culturaNome,
        BigDecimal prntUtilizado,
        String phReferencia,

        String classeArgila,
        String classeMateriaOrganica,
        String classeFosforo,
        String classePotassio,

        BigDecimal somaBases,
        BigDecimal ctcEfetiva,

        BigDecimal necessidadeCalcarioPrnt100,
        BigDecimal calcarioRecomendado,
        BigDecimal recomendacaoN,
        BigDecimal recomendacaoP2O5,
        BigDecimal recomendacaoK2O,
        CommercialFertilizersResponse fertilizantesComerciais,
        List<String> observacoesTecnicas
) {}