// =====================================================
//  app.js — INTERFACE do Mini-CRM
//  Aqui fica o código que liga os botões e o ecrã
//  aos dados.
// =====================================================

// ===== AULA 6: COLAR AQUI =====
// Verifica se os dados do cliente estão corretos.
// Devolve uma mensagem de erro, ou '' (texto vazio) se estiver tudo bem.
function validarCliente(nome, email, nif, telefone) {
  if (nome === '') {
    return 'It is mandatory to insert the name.';
  }
  if (email !== '' && !email.includes('@')) {
    return 'Invalid E-mail (missing @).';
  }
  if (nif !== '' && (nif.length !== 9 || isNaN(nif))) {
    return 'The NIF needs to have exactly 9 digits.';
  }
  
  if (telefone !== '' && (telefone.length !== 9 || isNaN(telefone) || (telefone[0] !== '9' && telefone[0] !== '2'))) {
    return 'The phone number needs to have exactly 9 digits'
  }
  return '';
}

// Mostra uma mensagem por baixo do formulário.
// tipo: 'sucesso' (verde), 'erro' (vermelho) ou 'info' (azul)
function mostrarMensagem(texto, tipo) {
  const caixa = document.getElementById('mensagem');
  caixa.textContent = texto;
  caixa.className = 'mensagem ' + tipo;
  setTimeout(function () {caixa.textContent = ''}, 3000);
}
// A nossa "tabela" de clientes, lida do browser (ver dados.js).
let clientes = carregar('clientes');
// Corre quando se clica no botão "Guardar".
// Se o campo escondido "cliente-id" tiver um número, estamos a EDITAR.
// Se estiver vazio, estamos a CRIAR um cliente novo.
function guardarCliente() {
  const idEmEdicao = document.getElementById('cliente-id').value;

  // Junta os dados do formulário num OBJETO (um "registo")
  const cliente = {
    id: novoId(),                                   // chave primária
    nome: document.getElementById('nome').value.trim(),
    empresa: document.getElementById('empresa').value.trim(),
    email: document.getElementById('email').value.trim(),
    telefone: document.getElementById('telefone').value.trim(),
    nif: document.getElementById('nif').value.trim(),
    estado: document.getElementById('estado').value,
    cidade: document.getElementById('cidade').value.trim(),
    notas: document.getElementById('notas').value.trim(),
    criadoEm: new Date().toISOString().slice(0, 10) // data de hoje: AAAA-MM-DD
  };
  const erro = validarCliente(cliente.nome, cliente.email, cliente.nif, cliente.telefone);
  if (erro !== '') {
    mostrarMensagem(erro, 'erro');
    return;
  }

  if (idEmEdicao === '') {
    // CRIAR: acrescenta um registo novo
    clientes.push(cliente);
    mostrarMensagem('Client ' + cliente.nome + ' was saved successfully!', 'sucesso');
  } else {
    // EDITAR: troca o registo antigo pelo novo (mantendo o id e a data)
    const posicao = posicaoDoCliente(Number(idEmEdicao));
    cliente.id = clientes[posicao].id;
    cliente.criadoEm = clientes[posicao].criadoEm;
    clientes[posicao] = cliente;
    mostrarMensagem('Client ' + cliente.nome + ' was changed successfully!', 'sucesso');
  }

  guardar('clientes', clientes);                  // grava no browser (dados.js)
  document.getElementById('form-cliente').reset(); // limpa o formulário
  document.getElementById('cliente-id').value = '';// sai do modo de edição
  document.getElementById('botao-guardar').textContent = 'Save';
  atualizarEcra();                                 // volta a desenhar tudo                               // volta a desenhar a tabela
}

function questaoApagar() {
 if (confirm('Are you sure about this?')) {
  apagarClientes()
 } else {
 }
}

function apagarClientes() {
  if (clientes.length === 0) {
    mostrarMensagem('There is no database to delete', 'erro');
    return;
  }
  clientes = [];
  guardar('clientes', clientes);
  atualizarEcra();
  mostrarMensagem('The database has been deleted.', 'sucesso');
  }

function limparFormulario() {
    const resetform = document.getElementById("form-cliente");
    resetform.reset();
}


// ===== AULA 7: COLAR AQUI =====

function desenharTabela() {
  const corpo = document.getElementById('corpo-tabela');
  let html = '';
  for (const cliente of clientesVisiveis()) {
    html += linhaCliente(cliente);
  }
  corpo.innerHTML = html;
  if (clientes.length === 0) {
    corpo.innerHTML = '<tr><td colspan="7"> There are no clients yet. </td></tr>';
  }
}
// Troca os caracteres especiais do HTML para o texto aparecer tal e qual
// (protege o CRM contra "injeção de HTML").
function limpar(texto) {
  if (texto === undefined || texto === null) {
    texto = '';
  }
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Cria o HTML de UMA linha da tabela para um cliente,
// já com os botões de ações (cada botão sabe o id do seu cliente).
function linhaCliente(cliente) {
  return `
    <tr>
      <td>${limpar(cliente.nome)}</td>
      <td>${limpar(cliente.empresa)}</td>
      <td>${limpar(cliente.email)}</td>
      <td>${limpar(cliente.telefone)}</td>
      <td>${limpar(cliente.nif)}</td>
      <td><span class="estado estado-${limpar(cliente.estado)}">${cliente.estado}</span></td>
      <td>${limpar(cliente.cidade)}</td>
      <td class="acoes">
        <!-- AULA 13: COLAR AQUI O BOTÃO VER -->
        <button type="button" onclick="verCliente(${cliente.id})" title="See File">👁️</button>
        <button type="button" onclick="editarCliente(${cliente.id})" title="Edit">✏️</button>
        <button type="button" onclick="apagarCliente(${cliente.id})" title="Delete">🗑️</button>
        <button type="button" onclick="converterCliente(${cliente.id})" title="Convert">🔄</button>
      </td>
    </tr>`;
}
// Volta a desenhar tudo o que aparece no ecrã.
// Chamamos esta função sempre que os dados mudam.
function atualizarEcra() {
  desenharTabela();
  numClientes();
  contagemEstados();
  // AULA 13: COLAR AQUI (dentro desta função)
  desenharInteracoes();
  numInteracoes();
  // AULA 14: COLAR AQUI (dentro desta função)
  preencherSelectClientes();
desenharQuadro();
  // AULA 15: COLAR AQUI (dentro desta função)
  desenharPainel();
}
// ===== AULA 9: COLAR AQUI =====
// Procura um cliente pelo id e devolve a POSIÇÃO dele na lista (ou -1 se não existir).
function posicaoDoCliente(id) {
  for (let i = 0; i < clientes.length; i++) {
    if (clientes[i].id === id) {
      return i;
    }
  }
  return -1;
}

// Procura um cliente pelo id e devolve o REGISTO (ou null se não existir).
function procurarCliente(id) {
  const posicao = posicaoDoCliente(id);
  if (posicao === -1) {
    return null;
  }
  return clientes[posicao];
}

// Apaga um cliente (depois de pedir confirmação).
function apagarCliente(id) {
  const cliente = procurarCliente(id);
  const certeza = confirm('Are you sure that you want to delete ' + cliente.nome + '?');
  if (!certeza) {
    return;
  }
  clientes.splice(posicaoDoCliente(id), 1);   // tira 1 elemento daquela posição
  const restantes = clientes.filter(cliente => id !== cliente.id);
guardar('clientes', restantes);

const interacaoRestantes = interacoes.filter(interacao => id !== interacao.clienteId);
interacoes = interacaoRestantes;
guardar('interacoes', interacaoRestantes);
document.getElementById('detalhe').hidden = true;
  atualizarEcra();
  mostrarMensagem('Client deleted.', 'info');
}

// Passa os dados de um cliente para o formulário, para os podermos alterar.
function editarCliente(id) {
  const cliente = procurarCliente(id);
  document.getElementById('cliente-id').value = cliente.id;
  document.getElementById('nome').value = cliente.nome;
  document.getElementById('empresa').value = cliente.empresa;
  document.getElementById('email').value = cliente.email;
  document.getElementById('telefone').value = cliente.telefone;
  document.getElementById('nif').value = cliente.nif;
  document.getElementById('estado').value = cliente.estado;
  document.getElementById('cidade').value = cliente.cidade;
  document.getElementById('notas').value = cliente.notas;
  document.getElementById('nome').focus();
  document.getElementById('botao-guardar').textContent = 'Update';
  document.getElementById('botao-cancelar').hidden = false;
  mostrarMensagem('Editing ' + cliente.nome + '. Change the information and click Save.', 'info');
}

function cancelarEdicao() {
  document.getElementById('form-cliente').reset();
  document.getElementById('cliente-id').value = '';
  document.getElementById('botao-guardar').textContent = 'Save';
  document.getElementById('botao-cancelar').hidden = true;
}

function converterCliente(id) {
  const cliente = procurarCliente(id);
  cliente.estado = 'Client';
  guardar('clientes', clientes)
  atualizarEcra();
}
// ===== AULA 10: COLAR AQUI =====

// Devolve só os clientes que passam na pesquisa e no filtro, já ordenados.
// É o equivalente a uma consulta SQL: SELECT ... WHERE ... ORDER BY ...
function clientesVisiveis() {
  const texto = document.getElementById('pesquisa').value.trim().toLowerCase();
  const estado = document.getElementById('filtro-estado').value;
  const ordem = document.getElementById('ordenacao').value;
  const datas = document.getElementById('data-criacao').value;

  // 1) FILTRAR (como o WHERE do SQL)
  const resultado = [];
  for (const cliente of clientes) {
    const nomePassa = cliente.nome.toLowerCase().includes(texto) || cliente.cidade.toLowerCase().includes(texto);
    const estadoPassa = estado === '' || cliente.estado === estado;
    if (nomePassa && estadoPassa) {
      resultado.push(cliente);
    }
  }

  // 2) ORDENAR (como o ORDER BY do SQL)
  if (ordem === 'nome-az') {
    resultado.sort((a, b) => a.nome.localeCompare(b.nome));
  } else if (ordem === 'nome-za') {
    resultado.sort((a, b) => b.nome.localeCompare(a.nome));
  }

  if (datas === 'recente') {
    resultado.sort((a, b) => b.criadoEm.localeCompare(a.criadoEm));
  } else if (datas === 'antigo') {
    resultado.sort((a, b) => a.criadoEm.localeCompare(b.criadoEm));
  }

  return resultado;
}

function numClientes() {
  const totalClientes = clientes.length;
  document.getElementById('total-clientes').textContent = totalClientes;
}

function numInteracoes() {
  const totalInteracoes = interacoes.length;
  document.getElementById('numero-interacao').textContent = totalInteracoes;
}

function contagemEstados() {
  let leads = 0;
  let clients = 0;
  let inactive = 0;

  for(const cliente of clientes) {
    if (cliente.estado === "Lead") {
      leads++;
    } else if (cliente.estado === "Client") {
      clients++;
    } else if (cliente.estado === "Inactive") {
      inactive++;
    }
  }
   document.getElementById('contagem-estados').textContent = `Leads: ${leads} | Clients: ${clients} | Inactive: ${inactive}`;
}

// ===== AULA 13: COLAR AQUI =====
// A tabela das interações (chamadas, emails, reuniões...).
// Cada interação tem um clienteId: é a CHAVE ESTRANGEIRA que a liga ao seu cliente.
let interacoes = carregar('interacoes');

// Guarda o id do cliente que está aberto na ficha (null = nenhum).
let clienteAberto = null;

// Abre a ficha de um cliente, com o histórico de interações.
function verCliente(id) {
  clienteAberto = id;
  const cliente = procurarCliente(id);
  document.getElementById('detalhe-nome').textContent = cliente.nome;
  document.getElementById('detalhe-info').textContent =
    cliente.empresa + ' · ' + cliente.email + ' · ' + cliente.telefone + ' · ' + cliente.estado;
  document.getElementById('int-data').value = new Date().toISOString().slice(0, 10);
  document.getElementById('detalhe').hidden = false;
  desenharInteracoes();
  document.getElementById('detalhe').scrollIntoView({ behavior: 'smooth' });
}

// Fecha a ficha do cliente.
function fecharDetalhe() {
  clienteAberto = null;
  document.getElementById('detalhe').hidden = true;
}

// Mostra as interações do cliente aberto, da mais recente para a mais antiga.
// (é como um SELECT * FROM interacoes WHERE clienteId = ... ORDER BY data DESC)
function desenharInteracoes() {
  if (clienteAberto === null) {
    return;
  }
  const doCliente = [];
  for (const interacao of interacoes) {
    if (interacao.clienteId === clienteAberto) {
      doCliente.push(interacao);
    }
  }
  doCliente.sort((a, b) => b.data.localeCompare(a.data));

  let html = '';
  for (const interacao of doCliente) {
    html += `
      <li>
        <strong>${limpar(interacao.data)}</strong> · ${iconeTipo(interacao.tipo)} · ${limpar(interacao.tipo)}<br>
        ${limpar(interacao.descricao)}
        <button type="button" class="pequeno" onclick="apagarInteracao(${interacao.id})" title="Apagar">🗑️</button>
      </li>`;
  }
  if (html === '') {
    html = '<li class="vazio">There are no interactions with this client yet.</li>';
  }
  document.getElementById('lista-interacoes').innerHTML = html;
}

// Regista uma interação nova para o cliente aberto.
function guardarInteracao() {
  const descricao = document.getElementById('int-descricao').value.trim();
  if (descricao === '') {
    alert('Specify a description for the interaction.');
    return;
  }
  const interacao = {
    id: novoId(),
    clienteId: clienteAberto,          // chave estrangeira!
    data: document.getElementById('int-data').value,
    tipo: document.getElementById('int-tipo').value,
    descricao: descricao
  };
  interacoes.push(interacao);
  guardar('interacoes', interacoes);
  document.getElementById('int-descricao').value = '';
  atualizarEcra();
}

// Apaga uma interação.
function apagarInteracao(id) {
  if (!confirm('Delete this interaction?')) {
    return;
  }
  for (let i = 0; i < interacoes.length; i++) {
    if (interacoes[i].id === id) {
      interacoes.splice(i, 1);
      break;
    }
  }
  guardar('interacoes', interacoes);
  atualizarEcra();
}

function iconeTipo(tipo) {
  if (tipo === 'Call') {
    return '📞'
  } else if (tipo === 'E-mail') {
    return '✉️'
  } else if (tipo === 'Meeting') {
    return '🤝'
  } else if (tipo === 'Client Visit') {
    return '🚗'
  } else {
    return
  }
}

// ===== AULA 14: COLAR AQUI =====
// As fases por onde passa um negócio, por ordem.
const FASES = {
  novo: "New",
  proposta: "Proposal",
  negociacao: "Negotiation",
  ganho: "Closed",
  perdido: "Lost"
}

const MAPA_FASES = {
  "Novo": "novo",
  "Proposta": "proposta",
  "Negociação": "negociacao",
  "Ganho": "ganho",
  "Perdido": "perdido",
  "New": "novo"
}

// A tabela das oportunidades de negócio (cada uma tem um clienteId).
let oportunidades = carregar('oportunidades');

oportunidades = oportunidades.map(op => {
  if (MAPA_FASES[op.fase]) {
    return {...op, fase: MAPA_FASES[op.fase]}
  } else {
    return {...op}
  }})
guardar('oportunidades', oportunidades);

// Enche a lista de clientes do formulário de oportunidades.
function preencherSelectClientes() {
  const select = document.getElementById('op-cliente');
  const escolhido = select.value;            // lembra o que estava escolhido
  let html = '<option value="">— select a client —</option>';
  for (const cliente of clientes) {
    html += `<option value="${cliente.id}">${limpar(cliente.nome)}</option>`;
  }
  select.innerHTML = html;
  select.value = escolhido;
}

// Cria uma oportunidade nova (começa sempre na fase "Novo").
function guardarOportunidade() {
  const clienteId = document.getElementById('op-cliente').value;
  const titulo = document.getElementById('op-titulo').value.trim();
  if (clienteId === '' || titulo === '') {
    alert('Please select a client and specify a title.');
    return;
  }
  const oportunidade = {
    id: novoId(),
    clienteId: Number(clienteId),      // chave estrangeira
    titulo: titulo,
    valor: Number(document.getElementById('op-valor').value),
    fase: 'New',
    dataPrevista: document.getElementById('op-data').value
  };
  oportunidades.push(oportunidade);
  guardar('oportunidades', oportunidades);
  document.getElementById('form-oportunidade').reset();
  atualizarEcra();
}

// Procura uma oportunidade pelo id.
function procurarOportunidade(id) {
  for (const op of oportunidades) {
    if (op.id === id) {
      return op;
    }
  }
  return null;
}

// Desenha o quadro: uma coluna para cada fase.
function desenharQuadro() {
  let html = '';
  for (const fase of Object.values(FASES)) {
    html += `<div class="coluna"><h3>${fase}</h3>`;
    for (const op of oportunidades) {
      if (op.fase === Object.keys(FASES).find(chave => {
        return FASES[chave] === fase;
      })) {
        html += cartaoOportunidade(op);
      }
    }
    html += '</div>';
  }
  document.getElementById('quadro').innerHTML = html;
}

// Cria o HTML de um cartão de oportunidade.
function cartaoOportunidade(op) {
  const cliente = procurarCliente(op.clienteId);
  let nomeCliente = '(cliente apagado)';
  if (cliente !== null) {
    nomeCliente = cliente.nome;
  }
  return `
    <div class="cartao-op">
      <strong>${limpar(op.titulo)}</strong>
      <span>${limpar(nomeCliente)}</span>
      <span class="valor">${op.valor.toFixed(2).replace('.', ',')} €</span>
      <div class="acoes">
        <button type="button" onclick="avancarFase(${op.id})" title="Progress Phase">▶</button>
        <button type="button" onclick="recuarFase(${op.id})" title="Retreat Phase">◀</button>
        <button type="button" onclick="marcarPerdido(${op.id})" title="Mark Lost">✖</button>
        <button type="button" onclick="apagarOportunidade(${op.id})" title="Delete">🗑️</button>
      </div>
    </div>`;
}

// Passa a oportunidade para a fase seguinte (até "Ganho").
function avancarFase(id) {
  const op = procurarOportunidade(id);
  const posicao = Object.keys(FASES).indexOf(op.fase);
  if (posicao < Object.keys(FASES).indexOf('ganho')) {
    op.fase = Object.keys(FASES)[posicao + 1];
    guardar('oportunidades', oportunidades);
    atualizarEcra();
  }
}

function recuarFase(id) {
  const op = procurarOportunidade(id);
  const posicao = Object.keys(FASES).indexOf(op.fase);
  if (posicao === Object.keys(FASES).indexOf('perdido')) {
    op.fase = Object.keys(FASES)[Object.keys(FASES).indexOf('negociacao')];
  } else if (posicao > Object.keys(FASES).indexOf('novo')) {
    op.fase = Object.keys(FASES)[posicao - 1];
  } else {
    return;
  }
  guardar('oportunidades', oportunidades);
  atualizarEcra();
}

function marcarPerdido(id) {
  const op = procurarOportunidade(id);
  const posicao = Object.keys(FASES).indexOf(op.fase);
  if (posicao < Object.keys(FASES).indexOf('perdido')) {
    op.fase = Object.keys(FASES)[Object.keys(FASES).indexOf('perdido')];
    guardar('oportunidades', oportunidades);
    atualizarEcra();
  }
}

// Apaga uma oportunidade.
function apagarOportunidade(id) {
  if (!confirm('Delete this opportunity?')) {
    return;
  }
  for (let i = 0; i < oportunidades.length; i++) {
    if (oportunidades[i].id === id) {
      oportunidades.splice(i, 1);
      break;
    }
  }
  guardar('oportunidades', oportunidades);
  atualizarEcra();
}
// ===== AULA 15: COLAR AQUI =====
// Escreve um número como euros, à portuguesa (ex.: 1234.5 -> "1234,50 €").
function formatarEuros(valor) {
  return valor.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
}

// Cria o HTML de um cartão de indicador (KPI).
function cartaoKpi(titulo, valor) {
  return `<div class="kpi"><span>${titulo}</span><strong>${valor}</strong></div>`;
}

// Calcula os indicadores e desenha o painel.
function desenharPainel() {
  // 1) Contar os leads
  let leads = 0;
  for (const cliente of clientes) {
    if (cliente.estado === 'Lead') {
      leads++;
    }
  }

  let inativos = 0;
  for(const cliente of clientes) {
    if (cliente.estado === 'Inactive') {
      inativos++;
    }
  }

  // 2) Somar os valores das oportunidades
  let valorEmCurso = 0;
  let valorGanho = 0;
  let ganhos = 0;
  let perdidos = 0;
  for (const op of oportunidades) {
    if (op.fase === 'ganho') {
      valorGanho += op.valor;
      ganhos++;
    } else if (op.fase === 'perdido') {
      perdidos++;
    } else {
      valorEmCurso += op.valor;
    }
  }

  // 3) Taxa de conversão = ganhos / (ganhos + perdidos)
  let taxa = 0;
  if (ganhos + perdidos > 0) {
    taxa = Math.round((ganhos / (ganhos + perdidos)) * 100);
  }

  let ticketMedio = 0;
  if(ganhos === 0) {
    ticketMedio = 0;
  } else {
    ticketMedio = Math.round(valorGanho / ganhos);
  }

  // 4) Desenhar os cartões
  document.getElementById('kpis').innerHTML =
    cartaoKpi('Clients', clientes.length) +
    cartaoKpi('Leads to convert', leads) +
    cartaoKpi('Inactives to convert', inativos) +
    cartaoKpi('Value in progress', formatarEuros(valorEmCurso)) +
    cartaoKpi('Value closed', formatarEuros(valorGanho)) +
    cartaoKpi('Conversion rates', taxa + '%') +
    cartaoKpi('Average closed', formatarEuros(ticketMedio));

  desenharBarras();
}

// Desenha uma barra por fase, com comprimento proporcional ao valor.
function desenharBarras() {
  // 1) Somar o valor de cada fase e descobrir o maior
  const totais = [];
  let maior = 0;
  for (const fase of Object.keys(FASES)) {
    let total = 0;
    for (const op of oportunidades) {
      if (op.fase === fase) {
        total += op.valor;
      }
    }
    totais.push(total);
    if (total > maior) {
      maior = total;
    }
  }

  // 2) Desenhar: a fase com mais valor fica com 100% de largura
  let html = '';
  for (let i = 0; i < Object.keys(FASES).length; i++) {
    let largura = 0;
    if (maior > 0) {
      largura = Math.round((totais[i] / maior) * 100);
    }
    html += `
      <div class="barra-linha">
        <span>${Object.keys(FASES)[i]}</span>
        <div class="barra-fundo"><div class="barra barra-${i}" style="width: ${largura}%"></div></div>
        <span class="barra-valor">${formatarEuros(totais[i])}</span>
      </div>`;
  }
  document.getElementById('barras').innerHTML = html;
}
// ===== AULA 16: COLAR AQUI =====
// Cria um ficheiro com o conteúdo dado e faz o browser descarregá-lo.
function descarregarFicheiro(nomeFicheiro, conteudo, tipo) {
  const ficheiro = new Blob([conteudo], { type: tipo });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(ficheiro);
  link.download = nomeFicheiro;
  link.click();
}

// Prepara um valor para uma célula do CSV: põe-no entre aspas
// e duplica as aspas que já lá estejam (é a regra do formato CSV).
function celulaCSV(valor) {
  if (valor === undefined || valor === null) {
    valor = '';
  }
  return '"' + String(valor).replaceAll('"', '""') + '"';
}

// Junta uma lista de valores numa linha de CSV, separada por ;
// (o Excel em português usa ponto e vírgula, não vírgula).
function linhaCSV(valores) {
  const celulas = [];
  for (const valor of valores) {
    celulas.push(celulaCSV(valor));
  }
  return celulas.join(';') + '\r\n';
}

// RELATÓRIO: exporta os clientes para um ficheiro que abre no Excel.
function exportarClientesCSV() {
  const dataAtual = new Date().toISOString().slice(0, 10);
  let csv = linhaCSV(['Nome', 'Empresa', 'Email', 'Telefone', 'NIF', 'Estado', 'Criado em', 'Notas']);
  for (const c of clientes) {
    csv += linhaCSV([c.nome, c.empresa, c.email, c.telefone, c.nif, c.estado, c.criadoEm, c.notas]);
  }
  // O '\uFEFF' no início avisa o Excel que o texto é UTF-8 (para os acentos aparecerem bem).
  descarregarFicheiro('clientes' + '_' + dataAtual + '.csv', '\uFEFF' + csv, 'text/csv;charset=utf-8');
}

function exportarOportCSV() {
  const dataAtual = new Date().toISOString().slice(0, 10);
  let oportCSV = linhaCSV(['Título', 'Cliente', 'Valor', 'Fase', 'Data prevista']);
  for (const op of oportunidades) {
const cliente = procurarCliente(op.clienteId);
let nomeCliente = "";
  if (cliente !== null) {
    nomeCliente = cliente.nome;
  }
    oportCSV += linhaCSV([op.titulo, nomeCliente, op.valor, op.fase, op.data]);
  }
descarregarFicheiro('oportunidades' + '_' + dataAtual + '.csv', '\uFEFF' + oportCSV, 'text/csv;charset=utf-8');
}
// CÓPIA DE SEGURANÇA: guarda as 3 tabelas num ficheiro .json
function exportarCopia() {
  const copia = {
    clientes: clientes,
    interacoes: interacoes,
    oportunidades: oportunidades
  };
  const texto = JSON.stringify(copia, null, 2);
  descarregarFicheiro('copia-crm.json', texto, 'application/json');
}

// RESTAURAR: lê um ficheiro .json feito pela função anterior.
function importarCopia(evento) {
  const ficheiro = evento.target.files[0];
  if (!ficheiro) {
    return;
  }
  const leitor = new FileReader();
  leitor.onload = function () {
    try {
      const copia = JSON.parse(leitor.result);
      if (!confirm('This will REPLACE the actual data. Proceed?')) {
        return;
      }
      clientes = copia.clientes || [];
      interacoes = copia.interacoes || [];
      oportunidades = copia.oportunidades || [];
      guardar('clientes', clientes);
      guardar('interacoes', interacoes);
      guardar('oportunidades', oportunidades);
      atualizarEcra();
      alert('Copy restored successfully!');
    } catch (erro) {
      alert('This file is not a valid copy from the Mini-CRM.');
    }
  };
  leitor.readAsText(ficheiro);
  evento.target.value = '';   // permite escolher o mesmo ficheiro outra vez
}

// ===== ARRANQUE — AULA 7: COLAR AQUI (tem de ficar SEMPRE no fim do ficheiro) =====
atualizarEcra();