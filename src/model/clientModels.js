const clients = require("./clients.json");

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
    const clientWithId = { id: newId, ...newClient }
    clients.push(clientWithId);
    return clientWithId;
}

const update = (id, updatedData) => {
    const index = clients.findIndex(client => client.id === id);

    if (index === -1) {
        return null;
    }

    clients[index] = { ...clients[index], ...updatedData };
    return clients[index];
}

const remove = (id) => {
    const index = clients.findIndex(client => client.id === id);

    if (index === -1) {
        return null;
    }

    const removeClient = clients.splice(index, 1);
    return removeClient[0];
}

module.exports = {
    findAll,
    findById,
    findByName,
    create,
    update,
    remove
}