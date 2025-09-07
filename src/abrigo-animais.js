const animais = {
  Rex:   { tipo: "cão",   brinquedos: ["RATO", "BOLA"] },
  Mimi:  { tipo: "gato",  brinquedos: ["BOLA", "LASER"] },
  Fofo:  { tipo: "gato",  brinquedos: ["BOLA", "RATO", "LASER"] },
  Zero:  { tipo: "gato",  brinquedos: ["RATO", "BOLA"] },
  Bola:  { tipo: "cão",   brinquedos: ["CAIXA", "NOVELO"] },
  Bebe:  { tipo: "cão",   brinquedos: ["LASER", "RATO", "BOLA"] },
  Loco:  { tipo: "jabuti", brinquedos: ["SKATE", "RATO"], especial: "ignoraOrdem" }
};

class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

    // transforma em array
    let brinquedosP1 = brinquedosPessoa1.split(",");
    let brinquedosP2 = brinquedosPessoa2.split(",");
    let ordem = ordemAnimais.split(",");

    // validar duplicados de brinquedos
    if (new Set(brinquedosP1).size !== brinquedosP1.length ||
        new Set(brinquedosP2).size !== brinquedosP2.length) {
      return { erro: "Brinquedo inválido" };
    }

    let adotados = { "pessoa 1": 0, "pessoa 2": 0 };
    let resultado = [];

    for (let animalNome of ordem) {
      let animal = animais[animalNome];
      if (!animal) {
        return { erro: "Animal inválido" };
      }

      let pode1 = this.podeAdotar(brinquedosP1, animal);
      let pode2 = this.podeAdotar(brinquedosP2, animal);

      // regra do gato: se as duas pessoas podem, ele fica no abrigo
      if (animal.tipo === "gato" && pode1 && pode2) {
        resultado.push(`${animalNome} - abrigo`);
      }
      else if (pode1 && !pode2 && adotados["pessoa 1"] < 3) {
        resultado.push(`${animalNome} - pessoa 1`);
        adotados["pessoa 1"]++;
      }
      else if (pode2 && !pode1 && adotados["pessoa 2"] < 3) {
        resultado.push(`${animalNome} - pessoa 2`);
        adotados["pessoa 2"]++;
      }
      else {
        resultado.push(`${animalNome} - abrigo`);
      }
    }

    return { lista: resultado.sort() }; // ordem alfabética
  }

  // verifica se a pessoa tem os brinquedos na ordem exigida
  podeAdotar(listaBrinquedos, animal) {
    let brinquedos = animal.brinquedos;

  if (animal.especial === "ignoraOrdem") {
    // percorre todos os brinquedos do animal
    for (let i = 0; i < brinquedos.length; i++) {
      let brinquedo = brinquedos[i];
      
      // se algum brinquedo não estiver na lista da pessoa entao já retorna falso
      if (!listaBrinquedos.includes(brinquedo)) {
        return false;
      }
    }
    // se passou por todos sem falhar entao retorna verdadeiro
    return true;
  } 

  //Validacao para os outros animais
    let id = 0;
    for (let brinquedo of listaBrinquedos) {
      if (brinquedo === brinquedos[id]) {
        id++;
      }
      if (id === brinquedos.length) return true;
    }
    return false;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
