package br.com.solotech.interpretation;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TechnicalManualRepository extends JpaRepository<TechnicalManual, Long> {
    Optional<TechnicalManual> findFirstByAtivoTrueOrderByAnoDesc();
}