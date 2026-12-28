package br.com.solotech.interpretation;

import br.com.solotech.dto.CommercialFertilizersResponse;

import java.math.BigDecimal;
import java.math.RoundingMode;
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
        CommercialFertilizersResponse fertilizantesComerciais,
        List<String> observacoesTecnicas
) {
    private static final BigDecimal TEOR_UREIA = new BigDecimal("0.45");
    private static final BigDecimal TEOR_MAP_P = new BigDecimal("0.52");
    private static final BigDecimal TEOR_MAP_N = new BigDecimal("0.11");
    private static final BigDecimal TEOR_SFS_P = new BigDecimal("0.18");
    private static final BigDecimal TEOR_KCL_K = new BigDecimal("0.60");

    public static CommercialFertilizersResponse calcularFertilizantesComerciais(
            BigDecimal recN, BigDecimal recP2O5, BigDecimal recK2O) {

        BigDecimal ureia = recN.divide(TEOR_UREIA, 1, RoundingMode.HALF_UP);
        BigDecimal map = recP2O5.divide(TEOR_MAP_P, 1, RoundingMode.HALF_UP);
        BigDecimal nDoMap = map.multiply(TEOR_MAP_N).setScale(1, RoundingMode.HALF_UP);

        BigDecimal nRestante = recN.subtract(nDoMap).max(BigDecimal.ZERO);
        BigDecimal ureiaComDesconto = nRestante.divide(TEOR_UREIA, 1, RoundingMode.HALF_UP);

        BigDecimal sfs = recP2O5.divide(TEOR_SFS_P, 1, RoundingMode.HALF_UP);
        BigDecimal kcl = recK2O.divide(TEOR_KCL_K, 1, RoundingMode.HALF_UP);

        return new CommercialFertilizersResponse(
                ureia, map, nDoMap, ureiaComDesconto, sfs, kcl
        );
    }
}