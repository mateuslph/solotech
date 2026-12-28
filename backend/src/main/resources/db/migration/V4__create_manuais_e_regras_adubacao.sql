-- ============================================================================
-- SoloTech - V4: Manuais Técnicos e Regras Dinâmicas de Adubação
-- Referência: Manual de Calagem e Adubação RS/SC (CQFS-RS/SC 2016)
-- Extrator: Mehlich-1 | Normas: ROLAS/RS
-- ============================================================================

CREATE TABLE manuais_tecnicos (
                                  id BIGSERIAL PRIMARY KEY,
                                  nome VARCHAR(100) NOT NULL UNIQUE,
                                  ano INTEGER NOT NULL,
                                  ativo BOOLEAN NOT NULL DEFAULT TRUE,
                                  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE regras_adubacao (
                                 id BIGSERIAL PRIMARY KEY,
                                 manual_id BIGINT NOT NULL REFERENCES manuais_tecnicos(id),
                                 cultura_id BIGINT NOT NULL REFERENCES culturas(id),
                                 nutriente VARCHAR(10) NOT NULL,      -- 'N', 'P2O5' ou 'K2O'
                                 classe_solo VARCHAR(20) NOT NULL,    -- 'Muito Baixo', 'Baixo', 'Médio', 'Alto', 'Muito Alto'
                                 dose_kg_ha NUMERIC(6, 2) NOT NULL,
                                 CONSTRAINT uk_regra_manual_cultura UNIQUE (manual_id, cultura_id, nutriente, classe_solo),
                                 CONSTRAINT ck_regra_nutriente CHECK (nutriente IN ('N', 'P2O5', 'K2O')),
                                 CONSTRAINT ck_regra_classe CHECK (classe_solo IN ('Muito Baixo', 'Baixo', 'Médio', 'Alto', 'Muito Alto'))
);

CREATE INDEX idx_regras_adubacao_lookup
    ON regras_adubacao(manual_id, cultura_id, nutriente, classe_solo);

-- ----------------------------------------------------------------------------
-- 1. Seed do Manual Técnico Vigente
-- ----------------------------------------------------------------------------
INSERT INTO manuais_tecnicos (nome, ano, ativo)
VALUES ('CQFS-RS/SC 2016 (Mehlich-1 / ROLAS-RS)', 2016, TRUE)
ON CONFLICT (nome) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 2. Seeds Iniciais de Regras de Adubação (kg/ha)
--    Usa subquery por nome (ILIKE) para vincular às culturas já semeadas no V2
-- ----------------------------------------------------------------------------

-- SOJA (Leguminosa: N = 0 pela fixação biológica)
INSERT INTO regras_adubacao (manual_id, cultura_id, nutriente, classe_solo, dose_kg_ha)
SELECT m.id, c.id, r.nutriente, r.classe_solo, r.dose_kg_ha
FROM manuais_tecnicos m
         JOIN culturas c ON LOWER(c.nome) = 'soja'
         CROSS JOIN (VALUES
                         -- Nitrogênio (FBN)
                         ('N',    'Baixo',        0.00),
                         ('N',    'Médio',        0.00),
                         ('N',    'Alto',         0.00),
                         -- Fósforo (P2O5 - 1º cultivo / referência grãos CQFS-RS/SC 2016)
                         ('P2O5', 'Muito Baixo', 140.00),
                         ('P2O5', 'Baixo',       100.00),
                         ('P2O5', 'Médio',        70.00),
                         ('P2O5', 'Alto',         50.00),
                         ('P2O5', 'Muito Alto',    0.00),
                         -- Potássio (K2O)
                         ('K2O',  'Muito Baixo', 120.00),
                         ('K2O',  'Baixo',        90.00),
                         ('K2O',  'Médio',        60.00),
                         ('K2O',  'Alto',         40.00),
                         ('K2O',  'Muito Alto',    0.00)
) AS r(nutriente, classe_solo, dose_kg_ha)
WHERE m.nome = 'CQFS-RS/SC 2016 (Mehlich-1 / ROLAS-RS)'
ON CONFLICT (manual_id, cultura_id, nutriente, classe_solo) DO NOTHING;

-- MILHO (Gramínea: alta resposta a N conforme M.O.)
INSERT INTO regras_adubacao (manual_id, cultura_id, nutriente, classe_solo, dose_kg_ha)
SELECT m.id, c.id, r.nutriente, r.classe_solo, r.dose_kg_ha
FROM manuais_tecnicos m
         JOIN culturas c ON LOWER(c.nome) = 'milho'
         CROSS JOIN (VALUES
                         -- Nitrogênio
                         ('N',    'Baixo',       120.00),
                         ('N',    'Médio',        90.00),
                         ('N',    'Alto',         60.00),
                         -- Fósforo (P2O5)
                         ('P2O5', 'Muito Baixo', 150.00),
                         ('P2O5', 'Baixo',       110.00),
                         ('P2O5', 'Médio',        80.00),
                         ('P2O5', 'Alto',         60.00),
                         ('P2O5', 'Muito Alto',    0.00),
                         -- Potássio (K2O)
                         ('K2O',  'Muito Baixo', 120.00),
                         ('K2O',  'Baixo',        90.00),
                         ('K2O',  'Médio',        60.00),
                         ('K2O',  'Alto',         40.00),
                         ('K2O',  'Muito Alto',    0.00)
) AS r(nutriente, classe_solo, dose_kg_ha)
WHERE m.nome = 'CQFS-RS/SC 2016 (Mehlich-1 / ROLAS-RS)'
ON CONFLICT (manual_id, cultura_id, nutriente, classe_solo) DO NOTHING;

-- TRIGO
INSERT INTO regras_adubacao (manual_id, cultura_id, nutriente, classe_solo, dose_kg_ha)
SELECT m.id, c.id, r.nutriente, r.classe_solo, r.dose_kg_ha
FROM manuais_tecnicos m
         JOIN culturas c ON LOWER(c.nome) = 'trigo'
         CROSS JOIN (VALUES
                         -- Nitrogênio
                         ('N',    'Baixo',        90.00),
                         ('N',    'Médio',        70.00),
                         ('N',    'Alto',         50.00),
                         -- Fósforo (P2O5)
                         ('P2O5', 'Muito Baixo', 120.00),
                         ('P2O5', 'Baixo',        90.00),
                         ('P2O5', 'Médio',        60.00),
                         ('P2O5', 'Alto',         45.00),
                         ('P2O5', 'Muito Alto',    0.00),
                         -- Potássio (K2O)
                         ('K2O',  'Muito Baixo', 100.00),
                         ('K2O',  'Baixo',        75.00),
                         ('K2O',  'Médio',        50.00),
                         ('K2O',  'Alto',         35.00),
                         ('K2O',  'Muito Alto',    0.00)
) AS r(nutriente, classe_solo, dose_kg_ha)
WHERE m.nome = 'CQFS-RS/SC 2016 (Mehlich-1 / ROLAS-RS)'
ON CONFLICT (manual_id, cultura_id, nutriente, classe_solo) DO NOTHING;

-- FEIJÃO
INSERT INTO regras_adubacao (manual_id, cultura_id, nutriente, classe_solo, dose_kg_ha)
SELECT m.id, c.id, r.nutriente, r.classe_solo, r.dose_kg_ha
FROM manuais_tecnicos m
         JOIN culturas c ON LOWER(c.nome) IN ('feijão', 'feijao')
         CROSS JOIN (VALUES
                         -- Nitrogênio
                         ('N',    'Baixo',         0.00),
                         ('N',    'Médio',         0.00),
                         ('N',    'Alto',          0.00),
                         -- Fósforo (P2O5)
                         ('P2O5', 'Muito Baixo', 120.00),
                         ('P2O5', 'Baixo',        90.00),
                         ('P2O5', 'Médio',        60.00),
                         ('P2O5', 'Alto',         40.00),
                         ('P2O5', 'Muito Alto',    0.00),
                         -- Potássio (K2O)
                         ('K2O',  'Muito Baixo', 100.00),
                         ('K2O',  'Baixo',        70.00),
                         ('K2O',  'Médio',        50.00),
                         ('K2O',  'Alto',         30.00),
                         ('K2O',  'Muito Alto',    0.00)
) AS r(nutriente, classe_solo, dose_kg_ha)
WHERE m.nome = 'CQFS-RS/SC 2016 (Mehlich-1 / ROLAS-RS)'
ON CONFLICT (manual_id, cultura_id, nutriente, classe_solo) DO NOTHING;