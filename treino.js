// =====================================================
//  treino.js — Treino de JavaScript (aulas 4, 5 e 7)
//  Abre o treino.html e vê os resultados na Consola (F12).
// =====================================================

// ===== AULA 4: COLAR AQUI =====
console.log('Olá! O JavaScript está a funcionar.');
// --- Variáveis e tipos de dados ---
const nomeCliente = 'Ana Silva';   // texto (string) — vai sempre entre aspas
let idade = 34;                    // número (number) — sem aspas
let clienteAtivo = true;           // verdadeiro ou falso (boolean)

console.log('Cliente:', nomeCliente);
console.log('Idade:', idade);
console.log('Ativo?', clienteAtivo);
console.log('Que tipo é a idade?', typeof idade);

idade = idade + 1;                 // fez anos! (let pode mudar, const não)
console.log('Idade no próximo ano:', idade);
// --- Contas de negócio: preço com IVA ---
const precoSemIva = 250;
const taxaIva = 0.23;              // 23% em Portugal continental
const valorIva = precoSemIva * taxaIva;
const precoComIva = precoSemIva + valorIva;

console.log('Preço sem IVA:', precoSemIva, '€');
console.log('IVA (23%):', valorIva, '€');
console.log('Preço com IVA:', precoComIva, '€');

// --- Desconto, arredondamento e juntar texto ---
const precoArtigo = 49.90;
const desconto = 0.15;             // 15%
const precoFinal = precoArtigo - precoArtigo * desconto;

console.log('Preço do Artigo:', precoArtigo, '€');
console.log('Valor do Desconto', precoArtigo * desconto, '€')
console.log('Preço com desconto:', precoFinal);
console.log('Arredondado a 2 casas:', precoFinal.toFixed(2), '€');

// Juntar texto com o sinal +
console.log('O cliente ' + nomeCliente + ' paga ' + precoFinal.toFixed(2) + ' €');
// ...ou com crases ` ` e ${ } (é mais fácil de ler)
console.log(`O cliente ${nomeCliente} paga ${precoFinal.toFixed(2)} €`);

const valorVenda = 2500;
const comissaoVenda = 0.05;
const valorFinal = valorVenda * comissaoVenda;

console.log ('Comissão do Vendedor:', valorFinal.toFixed(2), '€');
console.log (`Comissão do Vendedor: ${valorFinal.toFixed(2)} €`);

const valorArtigo = 19.90;
const valorArtigoFinal = valorArtigo * 3;
const porcentagemDesconto = 0.1;
const valorDesconto = valorArtigo * porcentagemDesconto * 3;
const valorArtigoComDesconto = valorArtigoFinal - valorDesconto
const valorIva2 = valorArtigoComDesconto * taxaIva;
const valorArtigoTrabalhado = valorArtigoComDesconto + valorIva2;

console.log (`Subtotal: ${valorArtigoFinal.toFixed(2)} €`);
console.log (`Valor Com Desconto: ${valorArtigoComDesconto.toFixed(2)} €`);
console.log (`Valor Final Com IVA: ${valorArtigoTrabalhado.toFixed(2)} €`);

const minutosReuniao = 200;
const minutosHora = 60

console.log (`${minutosReuniao} minutos = ${Math.floor(minutosReuniao/minutosHora)} h ${minutosReuniao%minutosHora} min`)

const madeiraIVA = 0.22
const açoresIVA = 0.16
const artigoEstudo = 100

console.log (`Valor do Artigo (Madeira e Açores): ${artigoEstudo} €`)
console.log (`Valor Com IVA Madeira: ${artigoEstudo * madeiraIVA + artigoEstudo} €`)
console.log (`Valor Com IVA Açores: ${artigoEstudo * açoresIVA + artigoEstudo} €`)

const anoAlex = 2000
let idadeProg = 0

idadeProg = idadeProg + 30

console.log (`Ano de Nascimento do Alexandre: ${anoAlex}`)
console.log (`Idade do Alexandre no ano 2030: ${idadeProg}`)
// ===== AULA 5: COLAR AQUI =====
// --- Decisões: if / else ---
const totalCompras = 1250;

if (totalCompras >= 1000) {
  console.log('Cliente VIP: portes grátis!');
} else {
  console.log('Cliente normal.');
}
// --- Validar os dados de um cliente ---
// Muda estes valores, grava (Ctrl+S), recarrega (F5) e vê o que acontece.
const nome = 'Rui Costa';
const email = 'ruicosta@gmail.com';
const nif = '123456789';

if (nome === '') {
  console.log('❌ O nome é obrigatório.');
} else {
  console.log('✅ Nome OK:', nome);
}

if (email.includes('@')) {
  console.log('✅ O email tem @.');
} else {
  console.log('❌ O email não tem @.');
}

if (nif.length === 9 && !isNaN(nif)) {
  console.log('✅ O NIF tem 9 algarismos.');
} else {
  console.log('❌ O NIF tem de ter 9 algarismos.');
}
// --- Juntar condições: && (E) e || (OU) ---
const temEmail = email !== '';
const temTelefone = false;

if (temEmail || temTelefone) {
  console.log('✅ Conseguimos contactar este cliente.');
} else {
  console.log('❌ Não temos forma de contactar este cliente!');
}

const estadoCliente = 'Lead';
if (estadoCliente === 'Lead' && totalCompras > 0) {
  console.log('Este lead já comprou: passa-o a Cliente!');
}

const telefoneVar = '912345672';
if ((telefoneVar.length === 9) && ((telefoneVar[0] === '9') || (telefoneVar[0] === '2'))) {
    console.log('✅ Telefone válido.');
} else {
    console.log('❌ Telefone inválido.');
}

const varEncomenda = -5

if (varEncomenda >= 50) {
    console.log('Portes Grátis!')
} else if (varEncomenda < 50 && varEncomenda > 0) {
    console.log('Portes: 3,99 €')
} else {
    console.log('❌ Encomenda inválida.')
} 

if (email.indexOf('@') > 0 && (email.lastIndexOf('.') > email.indexOf('@')) && !email.includes('..') && email.lastIndexOf('.') !== email.length -1 && email.indexOf('.') > (email.indexOf('@') + 2)) {
    console.log('✅ Email com formato válido.')
} else {
    console.log('❌ Email sem formato válido.')
}


// ===== AULA 7: COLAR AQUI =====
// --- Arrays (listas) ---
const vendasDaSemana = [90, 80, 180, 40, 235];
console.log('Vendas:', vendasDaSemana);
console.log('Primeira venda:', vendasDaSemana[0]);      // as posições começam no 0!
console.log('Quantas vendas?', vendasDaSemana.length);

// --- Ciclo for...of: repetir para cada elemento ---
let totalSemana = 0;
for (const venda of vendasDaSemana) {
  totalSemana = totalSemana + venda;
}
console.log('Total da semana:', totalSemana, '€');

// --- Acrescentar com push e ciclo for com contador ---
const produtos = ['Caneta', 'Caderno'];
produtos.push('Agrafador');
for (let i = 0; i < produtos.length; i++) {
  console.log((i + 1) + '. ' + produtos[i]);
}
