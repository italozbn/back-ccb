-- ============================================================
-- Tabelas do Sistema CCB - MySQL
-- ============================================================
-- Irmãos e Lista de presença usam a tabela existente aniversariante
-- (Id, Data, nome, responsavel). Não é criada aqui.
-- ============================================================

CREATE TABLE IF NOT EXISTS `culto` (
  `id` int NOT NULL AUTO_INCREMENT,
  `dia` varchar(20) NOT NULL,
  `hora` varchar(10) NOT NULL,
  `servico` varchar(100) NOT NULL,
  `tipoServico` varchar(50) NOT NULL,
  `atendidoPor` varchar(255) DEFAULT NULL,
  `resumo` text,
  `hinos` text,
  `palavra` text,
  `quantidadeMeninos` int DEFAULT NULL,
  `quantidadeMeninas` int DEFAULT NULL,
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `foto` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  `local` varchar(255) NOT NULL,
  `dia` varchar(20) DEFAULT NULL,
  `filename` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
);

-- Tabela aniversariante (já existente): usada para irmãos e lista de presença.
-- Colunas: Id (PK), Data (datetime, aniversário), nome, responsavel.
-- O endpoint GET/POST/DELETE /api/membros usa esta tabela.

CREATE TABLE IF NOT EXISTS `lista_presenca` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cultoId` int NOT NULL,
  `servico` varchar(100) NOT NULL,
  `data` varchar(20) NOT NULL,
  `hora` varchar(10) NOT NULL,
  `atendidoPor` varchar(255) DEFAULT NULL,
  `responsavel` varchar(255) DEFAULT NULL,
  `resumoMeninas` int NOT NULL DEFAULT 0,
  `resumoMeninos` int NOT NULL DEFAULT 0,
  `faltantes` text,
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `lista_presenca_item` (
  `id` int NOT NULL AUTO_INCREMENT,
  `listaPresencaId` int NOT NULL,
  `membroId` int NOT NULL,
  `nome` varchar(255) NOT NULL,
  `responsavel` varchar(255) DEFAULT NULL,
  `sexo` varchar(1) DEFAULT NULL,
  `presente` tinyint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `fk_lista_presenca` (`listaPresencaId`),
  KEY `idx_membro` (`membroId`),
  CONSTRAINT `fk_lista_presenca` FOREIGN KEY (`listaPresencaId`) REFERENCES `lista_presenca` (`id`) ON DELETE CASCADE
);
