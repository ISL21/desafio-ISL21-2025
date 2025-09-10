class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animaisDisponiveis = {
      'Rex':  { especie: 'cão',    brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { especie: 'gato',   brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { especie: 'gato',   brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { especie: 'gato',   brinquedos: ['RATO', 'BOLA'] },
      'Bola': { especie: 'cão',    brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { especie: 'cão',    brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { especie: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };


    const listaBrinquedos1 = brinquedosPessoa1.split(',').map(b => b.trim());
    const listaBrinquedos2 = brinquedosPessoa2.split(',').map(b => b.trim());
    const listaAnimais = ordemAnimais.split(',').map(a => a.trim());


    if (new Set(listaBrinquedos1).size !== listaBrinquedos1.length || new Set(listaBrinquedos2).size !== listaBrinquedos2.length) {
      return { erro: 'Brinquedo inválido' };
    }


    for (const nomeAnimal of listaAnimais) {
      if (!animaisDisponiveis[nomeAnimal]) {
        return { erro: 'Animal inválido' };
      }
    }


    let adocoesPessoa1 = 0;
    let adocoesPessoa2 = 0;
    const resultados = [];


    for (const nomeAnimal of listaAnimais) {
      const animal = animaisDisponiveis[nomeAnimal];
      let aptaPessoa1 = false;
      let aptaPessoa2 = false;


      if (adocoesPessoa1 < 3) {
        if (nomeAnimal === 'Loco') {

          if (adocoesPessoa1 > 0 && animal.brinquedos.every(b => listaBrinquedos1.includes(b))) {
            aptaPessoa1 = true;
          }
        } else { 
          let numBrinquedo = 0;
          for (const brinquedoPessoa of listaBrinquedos1) {
            if (brinquedoPessoa === animal.brinquedos[numBrinquedo]) {
              numBrinquedo++;
            }
            if (numBrinquedo === animal.brinquedos.length) {
              aptaPessoa1 = true;
              break; 
            }
          }
        }
      }


      if (adocoesPessoa2 < 3) {
        if (nomeAnimal === 'Loco') {
          if (adocoesPessoa2 > 0 && animal.brinquedos.every(b => listaBrinquedos2.includes(b))) {
            aptaPessoa2 = true;
          }
        } else {
          let numBrinquedo = 0;
          for (const brinquedoPessoa of listaBrinquedos2) {
            if (brinquedoPessoa === animal.brinquedos[numBrinquedo]) {
              numBrinquedo++;
            }
            if (numBrinquedo === animal.brinquedos.length) {
              aptaPessoa2 = true;
              break;
            }
          }
        }
      }

      if (aptaPessoa1 && !aptaPessoa2) {
        resultados.push(`${nomeAnimal} - pessoa 1`);
        adocoesPessoa1++;
      } else if (!aptaPessoa1 && aptaPessoa2) {
        resultados.push(`${nomeAnimal} - pessoa 2`);
        adocoesPessoa2++;
      } else {
        resultados.push(`${nomeAnimal} - abrigo`);
      }
    }


    return { lista: resultados.sort() };
  }
}


export { AbrigoAnimais as AbrigoAnimais };