package br.com.solotech.culture;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@RequestMapping("/api/v1/culturas")
public class CultureController {

    private final CultureService service;

    public CultureController(CultureService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<CultureResponse>> listar(
            @RequestParam(required = false) String grupo) {

        List<Culture> culturas = (grupo != null && !grupo.isBlank())
                ? service.listarAtivasPorGrupo(grupo.trim())
                : service.listarAtivas();

        List<CultureResponse> response = culturas.stream()
                .map(CultureResponse::fromEntity)
                .toList();

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CultureResponse> buscarPorId(@PathVariable Long id) {
        Culture cultura = service.buscarPorId(id);
        return ResponseEntity.ok(CultureResponse.fromEntity(cultura));
    }

    @PostMapping
    public ResponseEntity<CultureResponse> cadastrar(@RequestBody @Valid CultureRequest request) {
        Culture salva = service.cadastrar(
                request.nome(),
                request.grupoCultura(),
                request.validadaNoManual(),
                request.referenciaManual()
        );

        URI location = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(salva.getId())
                .toUri();

        return ResponseEntity.created(location).body(CultureResponse.fromEntity(salva));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CultureResponse> atualizar(
            @PathVariable Long id,
            @RequestBody @Valid CultureRequest request) {

        Culture atualizada = service.atualizar(
                id,
                request.nome(),
                request.grupoCultura(),
                request.validadaNoManual(),
                request.referenciaManual()
        );

        return ResponseEntity.ok(CultureResponse.fromEntity(atualizada));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> inativar(@PathVariable Long id) {
        service.inativar(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/reativar")
    public ResponseEntity<Void> reativar(@PathVariable Long id) {
        service.reativar(id);
        return ResponseEntity.noContent().build();
    }

    public record CultureRequest(
            @NotBlank(message = "O nome da cultura é obrigatório")
            @Size(max = 120, message = "O nome deve ter no máximo 120 caracteres")
            String nome,

            @Size(max = 100, message = "O grupo da cultura deve ter no máximo 100 caracteres")
            String grupoCultura,

            boolean validadaNoManual,

            @Size(max = 120, message = "A referência do manual deve ter no máximo 120 caracteres")
            String referenciaManual
    ) {}

    public record CultureResponse(
            Long id,
            String nome,
            String grupoCultura,
            boolean ativa,
            boolean validadaNoManual,
            String referenciaManual
    ) {
        public static CultureResponse fromEntity(Culture c) {
            return new CultureResponse(
                    c.getId(),
                    c.getNome(),
                    c.getGrupoCultura(),
                    c.isAtiva(),
                    c.isValidadaNoManual(),
                    c.getReferenciaManual()
            );
        }
    }
}