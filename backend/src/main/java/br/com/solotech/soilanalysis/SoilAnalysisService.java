package br.com.solotech.soilanalysis;

import br.com.solotech.culture.Culture;
import br.com.solotech.culture.CultureService;
import br.com.solotech.exception.BusinessException;
import br.com.solotech.exception.ResourceNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SoilAnalysisService {

    private final SoilAnalysisRepository repository;
    private final CultureService cultureService;

    public SoilAnalysisService(SoilAnalysisRepository repository, CultureService cultureService) {
        this.repository = repository;
        this.cultureService = cultureService;
    }

    @Transactional(readOnly = true)
    public Page<SoilAnalysis> listar(Long culturaId, String busca, Pageable pageable) {
        String termoNormalizado = normalizarOpcional(busca);
        return repository.buscarComFiltros(culturaId, termoNormalizado, pageable);
    }

    @Transactional(readOnly = true)
    public SoilAnalysis buscarPorId(Long id) {
        return repository.findWithCulturaById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Análise de solo não encontrada com o ID: " + id));
    }

    @Transactional
    public SoilAnalysis cadastrar(SoilAnalysisController.SoilAnalysisRequest req) {
        Culture cultura = cultureService.buscarPorId(req.culturaId());
        if (!cultura.isAtiva()) {
            throw new BusinessException("Não é possível vincular uma nova análise a uma cultura inativa.");
        }

        SoilAnalysis analise = new SoilAnalysis(
                cultura,
                normalizarOpcional(req.produtor()),
                normalizarOpcional(req.propriedade()),
                normalizarOpcional(req.talhao()),
                req.dataColeta(),
                normalizarOpcional(req.laboratorio()),
                normalizarOpcional(req.observacoes()),
                req.phAgua(),
                req.indiceSmp(),
                req.materiaOrganica(),
                req.argila(),
                req.fosforoP(),
                req.potassioK(),
                req.calcioCa(),
                req.magnesioMg(),
                req.aluminioAl()
        );

        return repository.save(analise);
    }

    @Transactional
    public SoilAnalysis atualizar(Long id, SoilAnalysisController.SoilAnalysisRequest req) {
        SoilAnalysis existente = buscarPorId(id);
        Culture cultura = cultureService.buscarPorId(req.culturaId());

        if (!cultura.isAtiva() && !cultura.getId().equals(existente.getCultura().getId())) {
            throw new BusinessException("Não é possível alterar a cultura para uma cultura inativa.");
        }

        existente.setCultura(cultura);
        existente.setProdutor(normalizarOpcional(req.produtor()));
        existente.setPropriedade(normalizarOpcional(req.propriedade()));
        existente.setTalhao(normalizarOpcional(req.talhao()));
        existente.setDataColeta(req.dataColeta());
        existente.setLaboratorio(normalizarOpcional(req.laboratorio()));
        existente.setObservacoes(normalizarOpcional(req.observacoes()));
        existente.setPhAgua(req.phAgua());
        existente.setIndiceSmp(req.indiceSmp());
        existente.setMateriaOrganica(req.materiaOrganica());
        existente.setArgila(req.argila());
        existente.setFosforoP(req.fosforoP());
        existente.setPotassioK(req.potassioK());
        existente.setCalcioCa(req.calcioCa());
        existente.setMagnesioMg(req.magnesioMg());
        existente.setAluminioAl(req.aluminioAl());

        return repository.save(existente);
    }

    @Transactional
    public void excluir(Long id) {
        SoilAnalysis existente = buscarPorId(id);
        repository.delete(existente);
    }

    private String normalizarOpcional(String valor) {
        return (valor == null || valor.isBlank()) ? null : valor.trim();
    }
}