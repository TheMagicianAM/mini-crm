-- Aula 12 · Ficha prática · [O teu nome e número]

-- 1) Clientes de uma cidade à minha escolha
SELECT * FROM clientes
WHERE cidade = 'Gondomar';

-- 2) Número de clientes por cidade
SELECT cidade, COUNT(*) AS total FROM clientes
GROUP BY cidade;

-- 3) Leads, do mais recente para o mais antigo
SELECT nome FROM clientes
WHERE estado = 'Lead'
ORDER BY criadoEm;