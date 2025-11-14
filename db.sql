CREATE DATABASE IF NOT EXISTS sistema_login;
USE sistema_login;
 
 
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
 
 
CREATE TABLE receitas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    nutriente VARCHAR(255) NOT NULL,
    imagem VARCHAR(255),
    ingredientes VARCHAR(255) NOT NULL,
    preparo VARCHAR(255) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
 
drop table receitas;
drop table avaliacoes;
drop table comentarios;
 
CREATE TABLE avaliacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    receita_id INT NOT NULL,
    nota INT CHECK (nota BETWEEN 1 AND 5),
    FOREIGN KEY (receita_id) REFERENCES receitas(id) ON DELETE CASCADE
);
 
select * from receitas;