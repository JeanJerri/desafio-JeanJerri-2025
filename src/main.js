import { AbrigoAnimais } from "./abrigo-animais.js"

import promptSync from 'prompt-sync'
const prompt = promptSync();

const brinquedos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE']
const animaisAbrigo = ['Rex', 'Mimi', 'Fofo', 'Zero', 'Bola', 'Bebe', 'Loco']
let brinquedosPessoa1, brinquedosPessoa2, animaisConsiderados, resultado

console.log(`
    Considere a seguinte lista de brinquedos:
    ${brinquedos}
`)

console.log('Informe os brinquedos favoritos da primeira pessoa.')
brinquedosPessoa1 = prompt('Informe o nome dos brinquedos separados por vírgula e sem espaço:')

console.log('Informe os brinquedos favoritos da segunda pessoa.')
brinquedosPessoa2 = prompt('Informe o nome dos brinquedos separados por vírgula e sem espaço:')

console.log(`
    Considere a seguinte lista de animais:
    ${animaisAbrigo}
`)
console.log('Informe os animais a serem considerados para a adoção:')
animaisConsiderados = prompt('Informe o nome dos animais separados por vírgula e sem espaço:')

const abrigo = new AbrigoAnimais()
resultado = abrigo.encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, animaisConsiderados)

console.log('RESULTADO DA ADOÇÃO')
if (resultado.erro) {
  console.log(`Erro: ${resultado.erro}`)
} else {
  console.log(resultado.lista)
}
