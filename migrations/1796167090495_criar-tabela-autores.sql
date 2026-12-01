-- Up Migration
CREATE TABLE autores (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL
);
-- Down Migration
DROP TABLE autores;
