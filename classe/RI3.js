class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }

    toString() {
        return `ddd: ${this.ddd} numero: ${this.numero}`;
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }

    toString() {
        return `Estado: ${this.estado} cidade: ${this.cidade} rua: ${this.rua} numero: ${this.numero}`;
    }
}

class Cliente {
    #cpf;

    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefones = new Set();
    }

    get cpf() {
        return this.#cpf;
    }

    getNomeMaiusculo() {
        return this.nome.toUpperCase();
    }

    getNomeMinusculo() {
        return this.nome.toLowerCase();
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    toString() {
        let resultado = `Nome: ${this.nome}\n${this.endereco.toString()}\n`;
        for (let tel of this.telefones) {
            resultado += `${tel.toString()}\n`;
        }
        return resultado;
    }
}

class Empresa {
    #cnpj;

    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set();
        this.telefones = new Set();
    }

    get cnpj() {
        return this.#cnpj;
    }

    getRazaoSocialMaiusculo() {
        return this.razaoSocial.toUpperCase();
    }

    getRazaoSocialMinusculo() {
        return this.razaoSocial.toLowerCase();
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    adicionarCliente(cliente) {
        this.clientes.add(cliente);
    }

    detalhe() {
        let resultado = `Razão Social: ${this.razaoSocial}\nNome fantasia: ${this.nomeFantasia}\n--------------------\n`;
        for (let cliente of this.clientes) {
            resultado += `${cliente.toString()}\n`;
        }
        return resultado;
    }
}

const enderecoEmpresa = new Endereco("RJ", "Nilópolis", "Rua João Rodrigues da Cunha", 1317);

const empresa = new Empresa("ABC LTDA", "Mercado Online", "12345678900001", enderecoEmpresa);

empresa.adicionarTelefone(new Telefone(99, 99999999));
empresa.adicionarTelefone(new Telefone(99, 99999999));

const clientesInfo = [
    {
        nome: "Leonardo",
        cpf: "11111111111",
        endereco: new Endereco("SP", "Tremembé", "Rua Major Zanani", 30),
        telefones: [new Telefone(99, 99999999), new Telefone(99, 99999999)]
    },
    {
        nome: "Catia",
        cpf: "22222222222",
        endereco: new Endereco("SP", "Aparecida", "Av Itaguaçu", 412),
        telefones: [new Telefone(88, 88888888), new Telefone(88, 88888888)]
    },
    {
        nome: "Anderson",
        cpf: "33333333333",
        endereco: new Endereco("SP", "Taubaté", "Av Independência", 789),
        telefones: [new Telefone(77, 77777777), new Telefone(77, 77777777)]
    },
    {
        nome: "Ricardo",
        cpf: "44444444444",
        endereco: new Endereco("SP", "São José dos Campos", "Av Andrômeda", 452),
        telefones: [new Telefone(66, 66666666), new Telefone(66, 66666666)]
    },
    {
        nome: "Lorena",
        cpf: "55555555555",
        endereco: new Endereco("RJ", "Nova Iguaçu", "Estrada De Madureira", 101),
        telefones: [new Telefone(55, 55555555), new Telefone(55, 55555555)]
    }
];

for (let info of clientesInfo) {
    const cliente = new Cliente(info.nome, info.cpf, info.endereco);
    info.telefones.forEach(tel => cliente.adicionarTelefone(tel));
    empresa.adicionarCliente(cliente);
}

console.log(empresa.detalhe());
