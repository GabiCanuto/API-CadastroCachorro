// src/controllers/cachorroController.js
const Cachorro = require('../models/cachorroModel');
const path = require('path');

async function cadastrarCachorro(req, res) {
  try {
    const {
      nome,
      raca,
      cor,
      porte,
      vacinas_aplicadas,
      idade,
      valor_apadrinhamento,
      sexo,
      castrado,
      descricao,
    } = req.body;

    if (!nome || !nome.trim()) {
      return res.status(400).json({ erro: 'O campo nome é obrigatório.' });
    }

    if (!raca || !raca.trim()) {
      return res.status(400).json({ erro: 'O campo raça é obrigatório.' });
    }

    // imagem (opcional, mas recomendada)
    let imagemPath = null;
    if (req.file) {
      imagemPath = path.join('uploads', req.file.filename);
    }

    const novoCachorro = {
      nome: nome.trim(),
      raca: raca.trim(),
      cor: cor || null,
      porte: porte || null,
      vacinas_aplicadas: vacinas_aplicadas || null,
      idade: idade || null,
      valor_apadrinhamento: valor_apadrinhamento || null,
      sexo: sexo || null,
      castrado: castrado === 'true' || castrado === '1' || castrado === true,
      descricao: descricao || null,
      imagem_path: imagemPath,
    };

    const id = await Cachorro.criarCachorro(novoCachorro);

    return res.status(201).json({
      mensagem: 'Cachorro cadastrado com sucesso.',
      id,
      ...novoCachorro,
    });
  } catch (err) {
    console.error('Erro ao cadastrar cachorro:', err);
    return res.status(500).json({ erro: 'Erro interno ao cadastrar cachorro.' });
  }
}

async function listarCachorros(req, res) {
  try {
    const cachorros = await Cachorro.listarCachorros();
    return res.json(cachorros);
  } catch (err) {
    console.error('Erro ao listar cachorros:', err);
    return res.status(500).json({ erro: 'Erro interno ao listar cachorros.' });
  }
}

module.exports = {
  cadastrarCachorro,
  listarCachorros,
};
