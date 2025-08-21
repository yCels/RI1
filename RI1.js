
const personagem1 = {
    nome: "Steve Rogers",
    codinome: "Capitão América",
    armaPrincipal: "Escudo americano",
    armaSecundaria: "",
    velocidade: 80,
    forca: 70,
    resistencia: 85,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Nível de Força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem2 = {
    nome: "Tony Stark",
    codinome: "Homem de Ferro",
    armaPrincipal: "Armadura tecnológica",
    armaSecundaria: "Mísseis guiados",
    velocidade: 75,
    forca: 85,
    resistencia: 80,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Nível de Força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem3 = {
    nome: "Thor Odinson",
    codinome: "Thor",
    armaPrincipal: "Mjölnir",
    armaSecundaria: "Poder do trovão",
    velocidade: 85,
    forca: 100,
    resistencia: 95,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Nível de Força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem4 = {
    nome: "Natasha Romanoff",
    codinome: "Viúva Negra",
    armaPrincipal: "Pistolas duplas",
    armaSecundaria: "Armas táticas",
    velocidade: 75,
    forca: 60,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Nível de Força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem5 = {
    nome: "Bruce Banner",
    codinome: "Hulk",
    armaPrincipal: "Força bruta",
    armaSecundaria: "",
    velocidade: 60,
    forca: 100,
    resistencia: 100,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Nível de Força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem6 = {
    nome: "Peter Parker",
    codinome: "Homem-Aranha",
    armaPrincipal: "Lançadores de teia",
    armaSecundaria: "Agilidade e sentidos-aranha",
    velocidade: 95,
    forca: 75,
    resistencia: 80,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Nível de Força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem7 = {
    nome: "Stephen Strange",
    codinome: "Doutor Estranho",
    armaPrincipal: "Magia",
    armaSecundaria: "Olho de Agamotto",
    velocidade: 65,
    forca: 50,
    resistencia: 80,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Nível de Força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem8 = {
    nome: "Shang-Chi",
    codinome: "Mestre do Kung Fu",
    armaPrincipal: "Os Dez Anéis",
    armaSecundaria: "Artes marciais",
    velocidade: 90,
    forca: 70,
    resistencia: 75,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Nível de Força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem9 = {
    nome: "Thanos",
    codinome: "Titã Louco",
    armaPrincipal: "Manopla do Infinito",
    armaSecundaria: "Força bruta",
    velocidade: 65,
    forca: 100,
    resistencia: 100,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Nível de Força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};


const personagens = [
    personagem1,
    personagem2,
    personagem3,
    personagem4,
    personagem5,
    personagem6,
    personagem7,
    personagem8,
    personagem9
]

function comparar(a, b) {
    let pontoa = 0;
    let pontob = 0;

    if (a.forca > b.forca) pontoa++; 
    else if (a.forca < b.forca) pontob++;

    if (a.velocidade > b.velocidade) pontoa++; 
    else if (a.velocidade < b.velocidade) pontob++;

    if (a.resistencia > b.resistencia) pontoa++; 
    else if (a.resistencia < b.resistencia) pontob++;

    console.log('           =LUTA=            ');
    console.log('Disputa entre ' + a.codinome + ' e ' + b.codinome + ':');

    if (pontoa > pontob) {
        console.log(a.codinome + ' venceu a disputa!');
        console.log(a.descricao());
    } else if (pontoa < pontob) {
        console.log(b.codinome + ' venceu a disputa!');
        console.log(b.descricao());
    } else {
        console.log('Empate!');
        console.log(a.descricao());
        console.log(b.descricao());
    }

    console.log('---------------------------------------');
}


for (let i = 0; i < personagens.length; i++) {
    for (let j = i + 1; j < personagens.length; j++) {
        comparar(personagens[i], personagens[j]);
    }
}
