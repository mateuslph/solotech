package br.com.solotech.culture;

import br.com.solotech.exception.BusinessException;
import br.com.solotech.exception.ResourceNotFoundException;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CultureService {

    private final CultureRepository repository;

    public CultureService(CultureRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<Culture> listarAtivas() {
        return repository.findAllByAtivaTrueOrderByNomeAsc();
    }

    @Transactional(readOnly = true)
    public List<Culture> listarAtivasPorGrupo(String grupoCultura) {
        return repository.findAllByGrupoCulturaIgnoreCaseAndAtivaTrueOrderByNomeAsc(grupoCultura);
    }

    @Transactional(readOnly = true)
    public Culture buscarPorId(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cultura não encontrada com o ID: " + id));
    }

    @Transactional
    public Culture cadastrar(String nome, String grupoCultura, boolean validadaNoManual, String referenciaManual) {
        String nomeNormalizado = normalizarNome(nome);

        if (repository.existsByNomeIgnoreCase(nomeNormalizado)) {
            throw new BusinessException("Já existe uma cultura cadastrada com o nome: " + nomeNormalizado);
        }

        Culture novaCultura = new Culture(
                nomeNormalizado,
                grupoCultura,
                true,
                validadaNoManual,
                referenciaManual
        );

        return repository.save(novaCultura);
    }

    @Transactional
    public Culture atualizar(Long id, String nome, String grupoCultura, boolean validadaNoManual, String referenciaManual) {
        Culture culturaExistente = buscarPorId(id);
        String nomeNormalizado = normalizarNome(nome);

        boolean nomeAlterado = !culturaExistente.getNome().equalsIgnoreCase(nomeNormalizado);
        if (nomeAlterado && repository.existsByNomeIgnoreCase(nomeNormalizado)) {
            throw new BusinessException("Já existe outra cultura cadastrada com o nome: " + nomeNormalizado);
        }

        culturaExistente.setNome(nomeNormalizado);
        culturaExistente.setGrupoCultura(grupoCultura);
        culturaExistente.setValidadaNoManual(validadaNoManual);
        culturaExistente.setReferenciaManual(referenciaManual);

        return repository.save(culturaExistente);
    }

    @Transactional
    public void inativar(Long id) {
        Culture cultura = buscarPorId(id);
        cultura.setAtiva(false);
        repository.save(cultura);
    }

    @Transactional
    public void reativar(Long id) {
        Culture cultura = buscarPorId(id);
        cultura.setAtiva(true);
        repository.save(cultura);
    }

    private String normalizarNome(String nome) {
        if (nome == null || nome.isBlank()) {
            throw new IllegalArgumentException("O nome da cultura é obrigatório.");
        }
        return nome.trim();
    }
}