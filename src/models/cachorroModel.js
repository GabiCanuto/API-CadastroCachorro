// src/models/cachorroModel.js
// VERSÃO COM MYSQL
const pool = require('../config/db');

async function criarCachorro(dados) {
  const sql = `
    INSERT INTO cachorros
      (nome, raca, cor, porte, vacinas_aplicadas, idade,
       valor_apadrinhamento, sexo, castrado, descricao, imagem_path)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const params = [
    dados.nome,
    dados.raca,
    dados.cor || null,
    dados.porte || null,
    dados.vacinas_aplicadas || null,
    dados.idade || null,
    dados.valor_apadrinhamento || null,
    dados.sexo || null,
    dados.castrado ? 1 : 0,
    dados.descricao || null,
    dados.imagem_path || null,
  ];

  const [result] = await pool.execute(sql, params);
  return result.insertId;
}

async function listarCachorros() {
  const sql = 'SELECT * FROM cachorros ORDER BY created_at DESC';
  const [rows] = await pool.execute(sql);
  return rows;
}

module.exports = {
  criarCachorro,
  listarCachorros,
};
