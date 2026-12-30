# Plano de testes — Mini-CRM · AM Solutions, S.A.

Testado por: Alexandre Martins · Data: 30/12/2026 · Browser: Chrome

| Nº | O que faço | Resultado esperado | Resultado obtido | OK? |
|----|------------|--------------------|------------------|-----|
| 1 | Crio um cliente com nome, email e NIF válidos e clico em Guardar | Aparece na tabela e surge a mensagem verde «… guardado com sucesso!» | Tudo funciona. | ✅ |
| 2 | Tento guardar um cliente sem nome | Mensagem vermelha «O nome é obrigatório.» e a tabela não muda | Funciona | ✅ |
| 3 | Escrevo um NIF com 8 algarismos (12345678) e guardo | Mensagem «O NIF tem de ter exatamente 9 algarismos.» | Funciona | ✅ |
| 4 | Escrevo um email sem @ (ana.exemplo.pt) e guardo | Mensagem «O email não é válido (falta o @).» | Funciona | ✅ |
| 5 | Clico em ✏️ num cliente, mudo o telefone e guardo | A tabela mostra o telefone novo e o cliente não aparece repetido | Funciona | ✅ |
| 6 | Clico em 🗑️ num cliente e depois em Cancelar | O cliente continua na tabela | Funciona | ✅ |
| 7 | Clico em 🗑️ num cliente e depois em OK | O cliente desaparece da tabela | Funciona | ✅ |
| 8 | Escrevo parte de um nome na pesquisa (ex.: «sil») | Só aparecem os clientes com «sil» no nome | Funciona | ✅ |
| 9 | Escolho um estado no filtro | Só aparecem os clientes com esse estado | Funciona | ✅ |
| 10 | Abro a ficha de um cliente (👁️) e registo duas interações com datas diferentes | As duas aparecem no histórico, a mais recente em primeiro | Funciona | ✅ |
| 11 | Crio uma oportunidade e clico em ▶ até não avançar mais | Avança uma fase de cada vez e pára em «Ganho» | Funciona | ✅ |
| 12 | Vejo o painel depois de ganhar a oportunidade do teste 11 | «Valor ganho» inclui o valor dessa oportunidade | Funciona | ✅ |
| 13 | Exporto os clientes e abro o ficheiro no Excel | Cada campo numa coluna e os acentos aparecem bem | Funciona | ✅ |
| 14 | Faço uma cópia de segurança, apago um cliente e restauro a cópia | Pede confirmação e o cliente apagado volta a aparecer | Funciona | ✅ |
| 15 | Carrego em F5 | Os clientes, as interações e as oportunidades continuam lá | Funciona | ✅ |
| 16 | Abro o CRM no modo telemóvel do DevTools (Ctrl+Shift+M) | Consigo ler tudo e usar todos os botões | Funciona | ✅ |