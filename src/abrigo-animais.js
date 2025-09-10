class AbrigoAnimais {

  constructor() {
    this.animais = [
      {nome:'Rex', especie:'cão', brinquedos:['RATO', 'BOLA']},
      {nome:'Mimi', especie:'gato', brinquedos:['BOLA', 'LASER']},
      {nome:'Fofo', especie:'gato', brinquedos:['BOLA', 'RATO', 'LASER']},
      {nome:'Zero', especie:'gato', brinquedos:['RATO', 'BOLA']},
      {nome:'Bola', especie:'cão', brinquedos:['CAIXA', 'NOVELO']},
      {nome:'Bebe', especie:'cão', brinquedos:['LASER', 'RATO', 'BOLA']},
      {nome:'Loco', especie:'jabuti', brinquedos:['SKATE', 'RATO']}
    ]

    this.brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE']
  }

  validarEntradas(brinquedosPessoa1, brinquedosPessoa2, animaisConsiderados) {
    const todosBrinquedos = [...brinquedosPessoa1, ...brinquedosPessoa2]

    if (new Set(todosBrinquedos).size !== todosBrinquedos.length) {
      return 'Brinquedo inválido'
    }

    for (const brinquedo of todosBrinquedos) {
      if (!this.brinquedosValidos.includes(brinquedo)) {
        return 'Brinquedo inválido'
      }
    }

    const nomesAnimaisValidos = this.animais.map(a => a.nome)
    for (const animal of animaisConsiderados) {
      if (!nomesAnimaisValidos.includes(animal)) {
        return 'Animal inválido'
      }
    }

    return null
  }

  podeAdotar(brinquedosPessoa, animal) {
    const brinquedosAnimal = animal.brinquedos
    if (animal.nome === 'Loco') {
      return brinquedosAnimal.every(b => brinquedosPessoa.includes(b))
    }

    let indiceBrinquedoAnimal = 0
    for (let i = 0; i < brinquedosPessoa.length; i++) {
      if (brinquedosPessoa[i] === brinquedosAnimal[indiceBrinquedoAnimal]) {
        indiceBrinquedoAnimal++
      }
      if (indiceBrinquedoAnimal === brinquedosAnimal.length) {
        return true
      }
    }
    return false
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const listabrinquedosPessoa1 = brinquedosPessoa1.split(',').map(b => b.trim())
    const listabrinquedosPessoa2 = brinquedosPessoa2.split(',').map(b => b.trim())
    const animaisConsideradosNomes = ordemAnimais.split(',').map(a => a.trim())

    const erro = this.validarEntradas(listabrinquedosPessoa1, listabrinquedosPessoa2, animaisConsideradosNomes)
    if (erro) {
      return { erro }
    }

    const adocoes = {
      pessoa1: [],
      pessoa2: []
    }
    const resultadoFinal = []

    const animaisConsiderados = animaisConsideradosNomes.map(nome =>
      this.animais.find(a => a.nome === nome)
    )

    for (const animal of animaisConsiderados) {
      const adocaoPessoa1 = this.podeAdotar(listabrinquedosPessoa1, animal)
      const adocaoPessoa2 = this.podeAdotar(listabrinquedosPessoa2, animal)

      let destino = 'abrigo'

      if (adocaoPessoa1 && !adocaoPessoa2) {
        if (adocoes.pessoa1.length < 3) {
           if (animal.nome === 'Loco' && adocoes.pessoa1.length === 0) {
            destino = 'abrigo'
          } else {
             destino = 'pessoa 1'
          }
        }
      } else if (!adocaoPessoa1 && adocaoPessoa2) {
        if (adocoes.pessoa2.length < 3) {
            if (animal.nome === 'Loco' && adocoes.pessoa2.length === 0) {
            destino = 'abrigo'
          } else {
             destino = 'pessoa 2'
          }
        }
      }

      if (destino === 'pessoa 1') {
        adocoes.pessoa1.push(animal.nome)
      } else if (destino === 'pessoa 2') {
        adocoes.pessoa2.push(animal.nome)
      }
      
      resultadoFinal.push(`${animal.nome} - ${destino}`)
    }

    resultadoFinal.sort()

    return { lista: resultadoFinal }
  }
}

export { AbrigoAnimais as AbrigoAnimais }
