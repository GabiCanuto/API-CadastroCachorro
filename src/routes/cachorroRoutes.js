const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const cachorroController = require('../controllers/cachorroController'); // só isso de require interno

// Configuração do multer para salvar em /uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.resolve('uploads'));
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `${timestamp}-${file.originalname}`);
  },
});

const upload = multer({ storage });

// POST /cachorros (com imagem)
router.post('/', upload.single('imagem'), cachorroController.cadastrarCachorro);

// GET /cachorros
router.get('/', cachorroController.listarCachorros);

module.exports = router;
