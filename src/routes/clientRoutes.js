const express = require('express');

const router = express.Router();

const clientController = require('../controller/clientController');

//Criando as rotas da nossa API
//1º Rota para obter todos os usuários
router.get('/', clientController.getAllClients);

//2º Rota para obter dados de um usuário por id
router.get('/:id', clientController.getClientById);

//3º Rota para obter dados de um usuário por nome
router.get('/name/:name', clientController.getClientByName);

//4º Rota para criar um novo usuário
router.post('/', clientController.createClient);

module.exports = router;