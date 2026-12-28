package br.com.solotech.culture;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CultureRepository extends JpaRepository<Culture, Long> {

    List<Culture> findAllByAtivaTrueOrderByNomeAsc();

    List<Culture> findAllByOrderByNomeAsc();

    Optional<Culture> findByNomeIgnoreCase(String nome);

    boolean existsByNomeIgnoreCase(String nome);

    List<Culture> findAllByGrupoCulturaIgnoreCaseAndAtivaTrueOrderByNomeAsc(String grupoCultura);

    List<Culture> findAllByGrupoCulturaIgnoreCaseOrderByNomeAsc(String grupoCultura);
}