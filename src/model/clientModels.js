//Simulação de um Banco de Dados em memória
let clients = [
    {id:1, name: 'Milla', telefone: '(11)94002-8922',
    endereco: 'Rua Nestor de Camargo, 61, Jd. Masé, Jandira, SP, 06604-190',
    dataCadastro: '2023/08/10', ativo: true
    },

    {id:2, name: 'Luana', telefone: '(11)94151-6907',
    endereco: 'Serra do Tucumaque, 70, Jd. Rosemeire, Itapevi, SP, 06637-720',
    dataCadastro: '2025/02/03', ativo: true
    },

    {id:3, name: 'Isabelly', telefone: '(11)95659-2389',
    endereco: 'Av. Brasil, 13, Jd. Alvorada, Jandira, SP, 06608-1367',
    dataCadastro: '2021/11/24', ativo: false
    }
];

//Função para buscar todos os clientes
const findAll = () => {
    return clients;
}

//Função para buscar um cliente por id
const findById = (id) => {
    return clients.find(client => client.id === id);
}

//Função para buscar um cliente por nome
const findByName = (name) => {
    return clients.find(client => client.name.toLowerCase() === name.toLowerCase());
}

//Adiciona um novo cliente
const create = (newClient) => {
    const newId = clients.length > 0 ? clients[clients.length - 1].id + 1 : 1;
    const clientWithId = {id: newId, ...newClient}
    clients.push(clientWithId);
    return clientWithId;
}

module.exports = {
    findAll,
    findById,
    findByName,
    create
}