DROP TABLE IF EXISTS servicos;

CREATE TABLE servicos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  telefone TEXT,
  carro TEXT NOT NULL,
  placa TEXT NOT NULL,
  data TEXT,
  foto TEXT,
  servico TEXT NOT NULL,
  detalhe TEXT,
  preco REAL NOT NULL,
  status TEXT DEFAULT 'Aguardando',
  forma_pagamento TEXT NOT NULL,
  parcelas TEXT DEFAULT '1'
);