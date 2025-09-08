const express = require('express');

const router = express.Router();

const productController = require('../controller/productController');

//Criando as rotas da nossa API
//1º Rota para obter todos os usuários
router.get('/', productController.getAllProducts);

//2º Rota para obter dados de um usuário por id
router.get('/:id', productController.getProductsById);

//3º Rota para obter dados de um usuário por nome
router.get('/name/:name', productController.getProductsByName);

//4º Rota para criar um novo usuário
router.post('/', productController.createProduct);

// 5º Rota para atualizar dados do cliente pelo ID
router.put('/:id', productController.updatedProduct);

// 6º Rota para deletar clientes pelo ID
router.delete('/:id', productController.removedProduct);

module.exports = router;