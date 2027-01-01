package br.com.solotech.interpretation;

import br.com.solotech.soilanalysis.SoilAnalysis;
import br.com.solotech.soilanalysis.SoilAnalysisService;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AgronomicInterpretationService {

    private static final BigDecimal K_TO_CMOLC = new BigDecimal("391");
    private static final BigDecimal CEM = new BigDecimal("100");
    private static final BigDecimal PRNT_PADRAO = new BigDecimal("80");

    private static final BigDecimal TEOR_UREIA = new BigDecimal("0.45");
    private static final BigDecimal TEOR_MAP_P = new BigDecimal("0.52");
    private static final BigDecimal TEOR_MAP_N = new BigDecimal("0.11");
    private static final BigDecimal TEOR_SFS_P = new BigDecimal("0.18");
    private static final BigDecimal TEOR_KCL_K = new BigDecimal("0.60");

    private final SoilAnalysisService soilAnalysisService;
    private final TechnicalManualRepository manualRepository;
    private final FertilizationRuleRepository ruleRepository;

    public AgronomicInterpretationService(
            SoilAnalysisService soilAnalysisService,
            TechnicalManualRepository manualRepository,
            FertilizationRuleRepository ruleRepository) {
        this.soilAnalysisService = soilAnalysisService;
        this.manualRepository = manualRepository;
        this.ruleRepository = ruleRepository;
    }

    @Transactional(readOnly = true)
    public SoilInterpretationResponse interpretar(Long analiseId, BigDecimal prntInformado) {
        SoilAnalysis a = soilAnalysisService.buscarPorId(analiseId);
        BigDecimal prnt = resolverPrnt(prntInformado);

        Optional<TechnicalManual> manualOpt = manualRepository.findFirstByAtivoTrueOrderByAnoDesc();
        Long manualId = manualOpt.map(TechnicalManual::getId).orElse(null);
        String nomeManual = manualOpt.map(TechnicalManual::getNome).orElse("CQFS-RS/SC 2016");

        List<String> notas = new ArrayList<>();
        notas.add("Interpretação baseada no Manual " + nomeManual + " — método Mehlich-1 (normas ROLAS/RS).");

        String classeArgila = classificarArgila(a.getArgila());
        String classeMo = classificarMateriaOrganica(a.getMateriaOrganica());
        String classeP = classificarFosforo(a.getFosforoP(), a.getArgila());
        String classeK = classificarPotassio(a.getPotassioK());

        BigDecimal kCmolc = a.getPotassioK().divide(K_TO_CMOLC, 4, RoundingMode.HALF_UP);
        BigDecimal somaBases = a.getCalcioCa().add(a.getMagnesioMg()).add(kCmolc)
                .setScale(2, RoundingMode.HALF_UP);
        BigDecimal ctcEfetiva = somaBases.add(a.getAluminioAl())
                .setScale(2, RoundingMode.HALF_UP);

        BigDecimal calcarioPrnt100 = calcularCalcarioSmpPh60(a.getPhAgua(), a.getIndiceSmp(), notas);
        BigDecimal calcarioPrnt = calcarioPrnt100.multiply(CEM)
                .divide(prnt, 2, RoundingMode.HALF_UP);

        Long culturaId = a.getCultura().getId();
        String nomeCultura = a.getCultura().getNome();

        BigDecimal recN = buscarDoseOuFallback(
                manualId, culturaId, "N", classeMo,
                recomendarNFallback(nomeCultura, classeMo), notas, nomeCultura);

        BigDecimal recP2O5 = buscarDoseOuFallback(
                manualId, culturaId, "P2O5", classeP,
                recomendarP2O5Fallback(classeP), notas, nomeCultura);

        BigDecimal recK2O = buscarDoseOuFallback(
                manualId, culturaId, "K2O", classeK,
                recomendarK2OFallback(classeK), notas, nomeCultura);

        CommercialFertilizersResponse fertilizantesComerciais =
                calcularFertilizantesComerciais(recN, recP2O5, recK2O);

        if (fertilizantesComerciais.mapKgHa().compareTo(BigDecimal.ZERO) > 0
                && recN.compareTo(BigDecimal.ZERO) > 0) {
            notas.add("Se optar por MAP (11-52-00), ele fornece "
                    + fertilizantesComerciais.nFornecidoPeloMap()
                    + " kg/ha de N; a dose ajustada de Ureia cai para "
                    + fertilizantesComerciais.ureiaDescontandoMap()
                    + " kg/ha.");
        }

        if (a.getPhAgua().compareTo(new BigDecimal("5.5")) < 0) {
            notas.add("pH em água abaixo de 5,5: priorizar a correção da acidez antes do plantio.");
        }

        return new SoilInterpretationResponse(
                a.getId(),
                nomeCultura,
                prnt.setScale(1, RoundingMode.HALF_UP),
                "6,0",
                classeArgila,
                classeMo,
                classeP,
                classeK,
                somaBases,
                ctcEfetiva,
                calcarioPrnt100,
                calcarioPrnt,
                recN,
                recP2O5,
                recK2O,
                fertilizantesComerciais,
                notas
        );
    }

    private BigDecimal resolverPrnt(BigDecimal prntInformado) {
        if (prntInformado == null) {
            return PRNT_PADRAO;
        }
        if (prntInformado.compareTo(BigDecimal.ZERO) <= 0 || prntInformado.compareTo(CEM) > 0) {
            throw new IllegalArgumentException("O PRNT deve ser maior que 0 e menor ou igual a 100.");
        }
        return prntInformado;
    }

    private CommercialFertilizersResponse calcularFertilizantesComerciais(
            BigDecimal recN, BigDecimal recP2O5, BigDecimal recK2O) {

        BigDecimal ureia = recN.divide(TEOR_UREIA, 1, RoundingMode.HALF_UP);
        BigDecimal map = recP2O5.divide(TEOR_MAP_P, 1, RoundingMode.HALF_UP);
        BigDecimal nDoMap = map.multiply(TEOR_MAP_N).setScale(1, RoundingMode.HALF_UP);

        BigDecimal nRestante = recN.subtract(nDoMap).max(BigDecimal.ZERO);
        BigDecimal ureiaComDesconto = nRestante.divide(TEOR_UREIA, 1, RoundingMode.HALF_UP);

        BigDecimal sfs = recP2O5.divide(TEOR_SFS_P, 1, RoundingMode.HALF_UP);
        BigDecimal kcl = recK2O.divide(TEOR_KCL_K, 1, RoundingMode.HALF_UP);

        return new CommercialFertilizersResponse(ureia, map, nDoMap, ureiaComDesconto, sfs, kcl);
    }

    private BigDecimal buscarDoseOuFallback(
            Long manualId,
            Long culturaId,
            String nutriente,
            String classeSolo,
            BigDecimal fallback,
            List<String> notas,
            String nomeCultura) {

        if (manualId != null) {
            Optional<FertilizationRule> regra = ruleRepository
                    .findByManualIdAndCulturaIdAndNutrienteAndClasseSolo(
                            manualId, culturaId, nutriente, classeSolo);
            if (regra.isPresent()) {
                return regra.get().getDoseKgHa();
            }
        }

        notas.add("Aviso: regra de " + nutriente + " (classe " + classeSolo
                + ") não encontrada para \"" + nomeCultura
                + "\" no banco; aplicada dose de referência padrão.");
        return fallback;
    }

    private String classificarArgila(BigDecimal argila) {
        double v = argila.doubleValue();
        if (v > 60) return "Classe 1 (> 60%)";
        if (v >= 41) return "Classe 2 (41–60%)";
        if (v >= 21) return "Classe 3 (21–40%)";
        return "Classe 4 (≤ 20%)";
    }

    private String classificarMateriaOrganica(BigDecimal mo) {
        double v = mo.doubleValue();
        if (v <= 2.5) return "Baixo";
        if (v <= 5.0) return "Médio";
        return "Alto";
    }

    private String classificarFosforo(BigDecimal p, BigDecimal argila) {
        double pv = p.doubleValue();
        double av = argila.doubleValue();
        double limiteCritico = (av > 60) ? 9.0 : (av >= 41 ? 12.0 : (av >= 21 ? 18.0 : 30.0));

        if (pv <= limiteCritico * 0.35) return "Muito Baixo";
        if (pv <= limiteCritico * 0.65) return "Baixo";
        if (pv <= limiteCritico) return "Médio";
        if (pv <= limiteCritico * 2.0) return "Alto";
        return "Muito Alto";
    }

    private String classificarPotassio(BigDecimal k) {
        double kv = k.doubleValue();
        if (kv <= 30) return "Muito Baixo";
        if (kv <= 60) return "Baixo";
        if (kv <= 90) return "Médio";
        if (kv <= 180) return "Alto";
        return "Muito Alto";
    }

    private BigDecimal calcularCalcarioSmpPh60(BigDecimal phAgua, BigDecimal smp, List<String> notas) {
        if (phAgua.compareTo(new BigDecimal("6.0")) >= 0) {
            notas.add("pH em água já está adequado (≥ 6,0): não há necessidade de calagem.");
            return BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        }

        double s = smp.doubleValue();
        double dose;
        if (s <= 4.4) dose = 15.0;
        else if (s <= 4.7) dose = 12.0;
        else if (s <= 5.0) dose = 9.0;
        else if (s <= 5.3) dose = 7.0;
        else if (s <= 5.6) dose = 5.0;
        else if (s <= 5.9) dose = 3.5;
        else if (s <= 6.2) dose = 2.2;
        else if (s <= 6.5) dose = 1.2;
        else dose = 0.0;

        return BigDecimal.valueOf(dose).setScale(2, RoundingMode.HALF_UP);
    }

    private BigDecimal recomendarNFallback(String cultura, String classeMo) {
        String c = cultura.toLowerCase();
        if (c.contains("soja") || c.contains("feijão") || c.contains("feijao")) {
            return BigDecimal.ZERO;
        }
        return switch (classeMo) {
            case "Baixo" -> new BigDecimal("120");
            case "Médio" -> new BigDecimal("90");
            default -> new BigDecimal("60");
        };
    }

    private BigDecimal recomendarP2O5Fallback(String classeP) {
        return switch (classeP) {
            case "Muito Baixo" -> new BigDecimal("140");
            case "Baixo" -> new BigDecimal("100");
            case "Médio" -> new BigDecimal("70");
            case "Alto" -> new BigDecimal("50");
            default -> BigDecimal.ZERO;
        };
    }

    private BigDecimal recomendarK2OFallback(String classeK) {
        return switch (classeK) {
            case "Muito Baixo" -> new BigDecimal("120");
            case "Baixo" -> new BigDecimal("90");
            case "Médio" -> new BigDecimal("60");
            case "Alto" -> new BigDecimal("40");
            default -> BigDecimal.ZERO;
        };
    }
}