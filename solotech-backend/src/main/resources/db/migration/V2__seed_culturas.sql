INSERT INTO culturas (nome, grupo_cultura, ativa, validada_no_manual, referencia_manual)
VALUES
    ('Soja', 'Grãos', TRUE, TRUE, 'CQFS-RS/SC 2016'),
    ('Milho', 'Grãos', TRUE, TRUE, 'CQFS-RS/SC 2016'),
    ('Trigo', 'Cereais de Inverno', TRUE, TRUE, 'CQFS-RS/SC 2016'),
    ('Aveia Branca', 'Cereais de Inverno', TRUE, TRUE, 'CQFS-RS/SC 2016'),
    ('Aveia Preta', 'Cobertura / Forrageira', TRUE, TRUE, 'CQFS-RS/SC 2016'),
    ('Cevada', 'Cereais de Inverno', TRUE, TRUE, 'CQFS-RS/SC 2016'),
    ('Feijão', 'Grãos', TRUE, TRUE, 'CQFS-RS/SC 2016'),
    ('Arroz Irrigado', 'Cereais', TRUE, TRUE, 'CQFS-RS/SC 2016'),
    ('Canola', 'Oleaginosas', TRUE, TRUE, 'CQFS-RS/SC 2016'),
    ('Pastagem de Inverno', 'Forrageiras', TRUE, TRUE, 'CQFS-RS/SC 2016'),
    ('Pastagem de Verão', 'Forrageiras', TRUE, TRUE, 'CQFS-RS/SC 2016')
ON CONFLICT (nome) DO NOTHING;