// =====================================================
//  dados.js — Camada de ACESSO A DADOS do Mini-CRM
//  Tudo o que é guardar e ler dados fica AQUI.
//  Os dados ficam guardados no browser (localStorage),
//  em texto no formato JSON.
// =====================================================

// ===== AULA 8: COLAR AQUI =====
// Lê uma "tabela" (lista de registos) guardada no browser.
// Se ainda não existir, devolve uma lista vazia [].
function carregar(tabela) {
  const texto = localStorage.getItem('crm_' + tabela);
  if (texto === null) {
    return [];
  }
  return JSON.parse(texto);
}

// Guarda uma "tabela" inteira no browser.
function guardar(tabela, lista) {
  const texto = JSON.stringify(lista);
  localStorage.setItem('crm_' + tabela, texto);
}

// Cria um número diferente de todos os outros,
// para servir de CHAVE PRIMÁRIA (id) de um registo.
let ultimoId = 0;
function novoId() {
  let id = Date.now();
  if (id <= ultimoId) {
    id = ultimoId + 1;
  }
  ultimoId = id;
  return id;
}