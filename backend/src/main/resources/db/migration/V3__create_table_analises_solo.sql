CREATE TABLE analises_solo (
                               id BIGSERIAL PRIMARY KEY,
                               cultura_id BIGINT NOT NULL REFERENCES culturas(id),

    -- Identificação opcional da amostra / laudo
                               produtor VARCHAR(120),
                               propriedade VARCHAR(120),
                               talhao VARCHAR(80),
                               data_coleta DATE,
                               laboratorio VARCHAR(120),
                               observacoes VARCHAR(500),

    -- Atributos químicos e físicos (padrão ROLAS / CQFS-RS/SC)
                               ph_agua NUMERIC(4, 2) NOT NULL,           -- ex.: 5.40
                               indice_smp NUMERIC(4, 2) NOT NULL,        -- ex.: 5.80
                               materia_organica NUMERIC(5, 2) NOT NULL,  -- % (m/v)
                               argila NUMERIC(5, 2) NOT NULL,            -- %
                               fosforo_p NUMERIC(8, 2) NOT NULL,         -- mg/dm³ (Mehlich-1)
                               potassio_k NUMERIC(8, 2) NOT NULL,        -- mg/dm³ (Mehlich-1)
                               calcio_ca NUMERIC(6, 2) NOT NULL,         -- cmolc/dm³
                               magnesio_mg NUMERIC(6, 2) NOT NULL,       -- cmolc/dm³
                               aluminio_al NUMERIC(6, 2) NOT NULL,       -- cmolc/dm³

                               created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
                               updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_analises_solo_cultura_id ON analises_solo(cultura_id);
CREATE INDEX idx_analises_solo_data_coleta ON analises_solo(data_coleta DESC);