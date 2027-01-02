package br.com.solotech.soilanalysis;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.net.URI;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Set;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@RequestMapping("/api/v1/analises-solo")
public class SoilAnalysisController {

    private static final Set<String> CAMPOS_ORDENACAO_PERMITIDOS = Set.of(
            "id",
            "produtor",
            "propriedade",
            "talhao",
            "dataColeta",
            "phAgua",
            "materiaOrganica",
            "fosforoP",
            "potassioK",
            "createdAt",
            "cultura.nome"
    );

    private static final Sort ORDENACAO_PADRAO = Sort.by(Sort.Direction.DESC, "createdAt");

    private final SoilAnalysisService service;

    public SoilAnalysisController(SoilAnalysisService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<Page<SoilAnalysisResponse>> listar(
            @RequestParam(required = false) Long culturaId,
            @RequestParam(required = false) String busca,
            @PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {

        Pageable pageableSeguro = sanitizarPageable(pageable);

        Page<SoilAnalysisResponse> response = service.listar(culturaId, busca, pageableSeguro)
                .map(SoilAnalysisResponse::fromEntity);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<SoilAnalysisResponse> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(SoilAnalysisResponse.fromEntity(service.buscarPorId(id)));
    }

    @PostMapping
    public ResponseEntity<SoilAnalysisResponse> cadastrar(@RequestBody @Valid SoilAnalysisRequest request) {
        SoilAnalysis salva = service.cadastrar(request);

        URI location = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(salva.getId())
                .toUri();

        return ResponseEntity.created(location).body(SoilAnalysisResponse.fromEntity(salva));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SoilAnalysisResponse> atualizar(
            @PathVariable Long id,
            @RequestBody @Valid SoilAnalysisRequest request) {

        SoilAnalysis atualizada = service.atualizar(id, request);
        return ResponseEntity.ok(SoilAnalysisResponse.fromEntity(atualizada));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        service.excluir(id);
        return ResponseEntity.noContent().build();
    }

    private Pageable sanitizarPageable(Pageable pageable) {
        List<Sort.Order> ordensValidas = pageable.getSort().stream()
                .filter(order -> CAMPOS_ORDENACAO_PERMITIDOS.contains(order.getProperty()))
                .toList();

        Sort sortSeguro = ordensValidas.isEmpty() ? ORDENACAO_PADRAO : Sort.by(ordensValidas);

        return PageRequest.of(
                pageable.getPageNumber(),
                pageable.getPageSize(),
                sortSeguro
        );
    }

    public record SoilAnalysisRequest(
            @NotNull(message = "A cultura é obrigatória")
            Long culturaId,

            @Size(max = 120, message = "O produtor deve ter no máximo 120 caracteres")
            String produtor,

            @Size(max = 120, message = "A propriedade deve ter no máximo 120 caracteres")
            String propriedade,

            @Size(max = 80, message = "O talhão deve ter no máximo 80 caracteres")
            String talhao,

            LocalDate dataColeta,

            @Size(max = 120, message = "O laboratório deve ter no máximo 120 caracteres")
            String laboratorio,

            @Size(max = 500, message = "As observações devem ter no máximo 500 caracteres")
            String observacoes,

            @NotNull(message = "O pH em água é obrigatório")
            @DecimalMin(value = "3.0", message = "pH em água mínimo permitido: 3.0")
            @DecimalMax(value = "10.0", message = "pH em água máximo permitido: 10.0")
            BigDecimal phAgua,

            @NotNull(message = "O índice SMP é obrigatório")
            @DecimalMin(value = "3.0", message = "Índice SMP mínimo permitido: 3.0")
            @DecimalMax(value = "9.0", message = "Índice SMP máximo permitido: 9.0")
            BigDecimal indiceSmp,

            @NotNull(message = "A matéria orgânica é obrigatória")
            @DecimalMin(value = "0.0", message = "Matéria orgânica não pode ser negativa")
            @DecimalMax(value = "100.0", message = "Matéria orgânica máxima: 100%")
            BigDecimal materiaOrganica,

            @NotNull(message = "O teor de argila é obrigatório")
            @DecimalMin(value = "0.0", message = "Argila não pode ser negativa")
            @DecimalMax(value = "100.0", message = "Argila máxima: 100%")
            BigDecimal argila,

            @NotNull(message = "O fósforo (P) é obrigatório")
            @DecimalMin(value = "0.0", message = "Fósforo (P) não pode ser negativo")
            BigDecimal fosforoP,

            @NotNull(message = "O potássio (K) é obrigatório")
            @DecimalMin(value = "0.0", message = "Potássio (K) não pode ser negativo")
            BigDecimal potassioK,

            @NotNull(message = "O cálcio (Ca) é obrigatório")
            @DecimalMin(value = "0.0", message = "Cálcio (Ca) não pode ser negativo")
            BigDecimal calcioCa,

            @NotNull(message = "O magnésio (Mg) é obrigatório")
            @DecimalMin(value = "0.0", message = "Magnésio (Mg) não pode ser negativo")
            BigDecimal magnesioMg,

            @NotNull(message = "O alumínio (Al) é obrigatório")
            @DecimalMin(value = "0.0", message = "Alumínio (Al) não pode ser negativo")
            BigDecimal aluminioAl
    ) {}

    public record SoilAnalysisResponse(
            Long id,
            Long culturaId,
            String culturaNome,
            String grupoCultura,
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
            BigDecimal aluminioAl,
            Instant createdAt,
            Instant updatedAt
    ) {
        public static SoilAnalysisResponse fromEntity(SoilAnalysis a) {
            return new SoilAnalysisResponse(
                    a.getId(),
                    a.getCultura().getId(),
                    a.getCultura().getNome(),
                    a.getCultura().getGrupoCultura(),
                    a.getProdutor(),
                    a.getPropriedade(),
                    a.getTalhao(),
                    a.getDataColeta(),
                    a.getLaboratorio(),
                    a.getObservacoes(),
                    a.getPhAgua(),
                    a.getIndiceSmp(),
                    a.getMateriaOrganica(),
                    a.getArgila(),
                    a.getFosforoP(),
                    a.getPotassioK(),
                    a.getCalcioCa(),
                    a.getMagnesioMg(),
                    a.getAluminioAl(),
                    a.getCreatedAt(),
                    a.getUpdatedAt()
            );
        }
    }
}