-- 1. CREATE - CADASTRAR
INSERT INTO servicos (nome, telefone, carro, placa, data, servico, detalhe, preco, status, forma_pagamento, parcelas) VALUES
('João Silva', '47999999999', 'Gol 2018', 'ABC-1234', '25/11/2026', 'Pintura', 'Pintura completa', 2500.00, 'Aguardando', 'Pix', '1');

-- 2. READ - CONSULTAR
SELECT * FROM servicos;

-- 3. UPDATE - EDITAR
UPDATE servicos SET status = 'Pronto' WHERE id = 1;

-- 4. DELETE - EXCLUIR
DELETE FROM servicos WHERE id = 1;