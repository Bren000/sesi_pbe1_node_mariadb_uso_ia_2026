
const express = require('express');
const router = express.Router();

const usuario = require('./controllers/usuario');
const usoia = require('./controllers/usoia');

// Rotas de usuários
router.get('/usuario', usuario.listar);
router.get('/usuario/:id', usuario.buscar);
router.post('/usuario', usuario.cadastrar);
router.put('/usuario/:id', usuario.atualizar);
router.delete('/usuario/:id', usuario.excluir);

// Login
router.post('/login', usuario.login);

// Rotas de usoia
router.get('/usoia', usoia.listar);
router.get('/usoia/:id', usoia.buscar);
router.post('/usoia', usoia.cadastrar);
router.put('/usoia/:id', usoia.atualizar);
router.delete('/usoia/:id', usoia.excluir);

// Resumo dos níveis de risco
router.get('/usoia/resumo/risco', usoia.resumo);

module.exports = router;
