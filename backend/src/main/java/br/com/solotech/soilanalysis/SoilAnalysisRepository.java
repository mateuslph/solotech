package br.com.solotech.soilanalysis;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SoilAnalysisRepository extends JpaRepository<SoilAnalysis, Long> {

    @EntityGraph(attributePaths = "cultura")
    List<SoilAnalysis> findAllByOrderByCreatedAtDesc();

    @EntityGraph(attributePaths = "cultura")
    List<SoilAnalysis> findAllByCulturaIdOrderByCreatedAtDesc(Long culturaId);

    @EntityGraph(attributePaths = "cultura")
    Optional<SoilAnalysis> findWithCulturaById(Long id);
}