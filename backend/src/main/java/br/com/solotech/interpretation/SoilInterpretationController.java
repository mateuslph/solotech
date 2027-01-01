package br.com.solotech.interpretation;

import java.math.BigDecimal;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/analises-solo")
public class SoilInterpretationController {

    private final AgronomicInterpretationService service;

    public SoilInterpretationController(AgronomicInterpretationService service) {
        this.service = service;
    }

    @GetMapping("/{id}/interpretacao")
    public ResponseEntity<SoilInterpretationResponse> interpretar(
            @PathVariable Long id,
            @RequestParam(required = false, defaultValue = "80") BigDecimal prnt) {

        return ResponseEntity.ok(service.interpretar(id, prnt));
    }
}