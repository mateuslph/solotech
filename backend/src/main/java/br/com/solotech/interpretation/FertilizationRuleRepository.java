package br.com.solotech.interpretation;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FertilizationRuleRepository extends JpaRepository<FertilizationRule, Long> {

    Optional<FertilizationRule> findByManualIdAndCulturaIdAndNutrienteAndClasseSolo(
            Long manualId,
            Long culturaId,
            String nutriente,
            String classeSolo
    );
}