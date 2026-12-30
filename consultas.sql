-- Aula 11 · Laboratório SQL · [Alexandre Martins]

-- 1) Nome e telefone de todos os clientes, por ordem alfabética
SELECT nome, telefone FROM clientes ORDER BY nome;

-- 2) Só os clientes com estado 'Cliente'
SELECT nome, estado FROM clientes
WHERE estado = 'Client';

-- 3) Clientes cujo email termina em .pt
SELECT * FROM clientes
WHERE email LIKE '%.pt';

-- 4) Número total de clientes
SELECT COUNT(*) AS total FROM clientes;

-- 5) Número de clientes por estado
SELECT estado, COUNT(*) AS total
FROM clientes
GROUP BY estado;

-- 6) [exemplo] Oportunidades com valor superior a 1000 €, da maior para a menor
SELECT titulo, valor FROM oportunidades
WHERE valor > 1000
ORDER BY valor DESC;

-- 7) [exemplo] Valor total das oportunidades ganhas
SELECT SUM(valor) AS total FROM oportunidades;

-- 8) [exemplo] Nome do cliente e título de cada oportunidade
SELECT clientes.nome, oportunidades.titulo
FROM oportunidades
JOIN clientes ON clientes.id = oportunidades.clienteId;

-- DESAFIO!!!
CREATE TABLE produtos (id INTEGER PRIMARY KEY, nome TEXT, valor REAL);

INSERT INTO produtos (nome, valor) VALUES ('Pistola', 540);
INSERT INTO produtos (nome, valor) VALUES ('Colete Kevlar', 278);
INSERT INTO produtos (nome, valor) VALUES ('Staff do Mago', 1729);

SELECT * FROM produtos
WHERE valor > 5;

UPDATE produtos SET valor = 150.31 WHERE nome = 'Colete Kevlar';

SELECT * FROM produtos;

INSERT INTO clientes (nome, estado) VALUES ('Alexandre Martins', 'Cliente');

UPDATE clientes SET estado = 'Client' WHERE nome = 'Alexandre Martins';

SELECT nome, estado FROM clientes
WHERE nome = 'Alexandre Martins';

DELETE FROM clientes WHERE nome = 'Alexandre Martins';

SELECT * FROM clientes;