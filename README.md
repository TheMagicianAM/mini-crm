# Mini-CRM · [Nome da tua empresa]

Aplicação web de gestão de clientes (CRM) em inglês para a AM Solutions, S.A., um escritório de contabilidade em Portugal.
Projeto de Linguagens de Programação — 12º ano, Técnico de Informática de Gestão, Escola de Comércio do Porto. (Realizado de forma independente, não fazendo parte da turma ou estabelecimento supracitados.)

> ⚠️ Todos os dados usados neste projeto são inventados.

## 🌐 Experimentar

Link: https://themagicianam.github.io/mini-crm/

![Captura de ecrã do Mini-CRM](captura.png)

## ▶️ Como abrir

1. Abre o link acima **ou** descarrega a pasta `meu-crm` para o teu computador.
2. Abre o ficheiro `index.html` num browser (Chrome, Edge ou Firefox).
3. Não é preciso instalar nada nem estar ligado à Internet.

## 📋 Como usar

### Clientes
1. Preenche o formulário (o nome é obrigatório) e clica em **Guardar**.
2. Para alterar um cliente, clica em ✏️, muda os dados e clica em **Guardar**.
3. Para apagar um cliente, clica em 🗑️ e confirma.
4. Usa a caixa de pesquisa, o filtro de estado e a ordenação por cima da tabela para encontrar clientes.

### Histórico de interações
1. Clica em 👁️ num cliente para abrir a ficha.
2. Escolhe a data e o tipo, escreve o que foi falado e clica em **Registar interação**.

### Oportunidades de negócio
1. Escolhe o cliente, escreve o título e o valor e clica em **Adicionar oportunidade**.
2. Clica em ▶ para passar a oportunidade à fase seguinte, até «Ganho».

### Painel
Mostra os indicadores do negócio: número de clientes, leads por converter, valor em curso, valor ganho e taxa de conversão.

### Relatórios e cópias de segurança
- **Exportar clientes (Excel)**: cria um ficheiro `.csv` que abre no Excel.
- **Fazer cópia de segurança**: descarrega um ficheiro `.json` com todos os dados.
- **Restaurar cópia**: volta a carregar uma cópia (substitui os dados atuais).

## ✨ Funcionalidades

- Registo, edição e eliminação de clientes, com validação do nome, do email e do NIF.
- Pesquisa, filtro por estado e ordenação.
- Histórico de interações de cada cliente.
- Oportunidades de negócio organizadas por fases.
- Painel com indicadores (KPI).
- Exportação para Excel e cópias de segurança.
- Proteção contra injeção de HTML.

## 💾 Onde ficam os dados

Os dados ficam guardados **no browser deste computador** (localStorage), em formato JSON.
Isto quer dizer que noutro computador, ou noutro browser, o CRM aparece vazio.
Faz cópias de segurança com regularidade em **Relatórios → Fazer cópia de segurança**.

## 🛠️ Tecnologias

HTML, CSS, JavaScript, localStorage (JSON) e SQL (laboratório com sql.js).

## 👤 Autor

Alexandre Martins · CET(Nível5) - Técnico de Contabilidade e Gestão · 2026/2027