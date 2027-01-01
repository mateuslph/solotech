package br.com.solotech.soilanalysis;

import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface SoilAnalysisRepository extends JpaRepository<SoilAnalysis, Long> {

    @EntityGraph(attributePaths = "cultura")
    @Query(
            value = """
                SELECT a FROM SoilAnalysis a
                WHERE (:culturaId IS NULL OR a.cultura.id = :culturaId)
                  AND (:busca IS NULL OR :busca = '' OR (
                       LOWER(COALESCE(a.produtor, '')) LIKE LOWER(CONCAT('%', :busca, '%'))
                       OR LOWER(COALESCE(a.propriedade, '')) LIKE LOWER(CONCAT('%', :busca, '%'))
                       OR LOWER(COALESCE(a.talhao, '')) LIKE LOWER(CONCAT('%', :busca, '%'))
                  ))
                """,
            countQuery = """
                SELECT COUNT(a) FROM SoilAnalysis a
                WHERE (:culturaId IS NULL OR a.cultura.id = :culturaId)
                  AND (:busca IS NULL OR :busca = '' OR (
                       LOWER(COALESCE(a.produtor, '')) LIKE LOWER(CONCAT('%', :busca, '%'))
                       OR LOWER(COALESCE(a.propriedade, '')) LIKE LOWER(CONCAT('%', :busca, '%'))
                       OR LOWER(COALESCE(a.talhao, '')) LIKE LOWER(CONCAT('%', :busca, '%'))
                  ))
                """
    )
    Page<SoilAnalysis> buscarComFiltros(
            @Param("culturaId") Long culturaId,
            @Param("busca") String busca,
            Pageable pageable
    );

    @EntityGraph(attributePaths = "cultura")
    Optional<SoilAnalysis> findWithCulturaById(Long id);
}