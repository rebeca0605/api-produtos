const productModel = require('../model/productModels');

//Controlador para listar todos os clientes
const getAllProducts = (req, res) => {
    const products = productModel.findAll();
    res.status(200).json(products);
}

//Método do controlador para obter um cliente por id
const getProductsById = (req, res) => {
    //Pegando o id que foi enviado na requisição
    const id = parseInt(req.params.id);

    //Chamando o método findById do clientModel
    const product = productModel.findById(id);

    if (product) {
        //Responder com status code de 200 (Sucesso!)
        //e devolver os dados do usuário em formato json
        res.status(200).json(product);
    } else {
        res.status(404).json({ mensagem: 'Cliente não encontrado no banco de dados!' });
    }
}

//Método do controlador para obter um cliente por nome
const getProductsByName = (req, res) => {
    //Pegando o nome que foi enviado na requisição
    const name = req.params.name;

    //Chamando o método findByName do clientModel
    const product = productModel.findByName(name)

    if (product) {
        //Responder com status code de 200 (Sucesso!)
        //e devolver os dados do usuário em formato json
        res.status(200).json(product);
    } else {
        res.status(404).json({ mensagem: 'Cliente não encontrado no banco de dados!' });
    }
}

//Método controlador para criar um novo usuário
const createProduct = (req, res) => {
    //Pegando os dados que foram enviados pelo Body (Corpo) da requisição
    const { name, descricao, preco, categoria, estoque, ativo } = req.body;

    //Validar se foram enviados
    if (!name || !descricao || !preco || !categoria || !estoque || ativo == undefined) {
        return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios!' });
    } else {
        const newProduct = productModel.create({ name, descricao, preco, categoria, estoque, ativo});
        res.status(201).json(newProduct);
    }
}

const updatedProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const updatedData = req.body;

    const updatedProduct = productModel.update(id, updatedData);

    if (updatedProduct) {
        res.status(200).json(updatedProduct);
    } else {
        res.status(404).json({ mensagem: 'Erro: Cliente não encontrado no banco de dados!' });
    }
}

const removedProduct = (req, res) => {
    const id = parseInt(req.params.id);

    const removedProduct = productModel.remove(id);

    if (removedProduct) {
        res.status(200).json(removedProduct);
    } else {
        res.status(404).json({ mensagem: 'Erro: Cliente não encontrado no banco de dados!' });
    }
}

module.exports = {
    getAllProducts,
    getProductsById,
    getProductsByName,
    createProduct,
    updatedProduct,
    removedProduct
}
