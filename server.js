const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const cachorroRoutes = require('./src/routes/cachorroRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// servir arquivos da pasta uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// rotas de cachorro
app.use('/cachorros', cachorroRoutes);

// rota raiz só pra teste
app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Cachorros 🐶 — MySQL + upload' });
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`API Cachorros rodando na porta ${PORT}`);
});
