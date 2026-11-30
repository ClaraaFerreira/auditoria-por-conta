/* Biblioteca permanente de auditoria — base de conhecimento.
   Referência normativa: NBC TA (CFC) e Pronunciamentos CPC vigentes na data de referência informada no app.
   Itens específicos das normas NÃO são citados: a norma é indicada e o item deve ser validado pelo auditor. */
var LIB = {};
var LIB_VERSAO = "1.0";
var LIB_DATA_REF = "2026-11-30";

var AFIRM = {
  EX: ["Existência", "O ativo ou passivo existe na data do balanço."],
  OC: ["Ocorrência", "A transação registrada aconteceu e pertence à entidade."],
  IN: ["Integridade", "Tudo o que deveria estar registrado foi registrado."],
  EXA: ["Exatidão", "Valores e dados foram registrados corretamente, sem erro de cálculo ou digitação."],
  MEN: ["Mensuração e avaliação", "O saldo está mensurado pelo critério correto (custo, valor justo, custo amortizado, valor recuperável)."],
  CL: ["Classificação", "O valor está na conta e no grupo corretos (circulante × não circulante; categoria da DRE)."],
  AP: ["Apresentação e divulgação", "O saldo está apresentado e divulgado em nota conforme a estrutura conceitual e os CPCs aplicáveis."],
  CO: ["Corte (cut-off)", "A transação foi registrada no período correto."],
  DO: ["Direitos e obrigações", "A entidade detém o direito sobre o ativo ou tem a obrigação do passivo."],
  COMP: ["Competência", "Receitas e despesas reconhecidas no período a que pertencem."],
  REC: ["Recuperabilidade", "O ativo não está registrado acima do valor que será recuperado (uso ou venda)."],
  ADQ: ["Adequação do passivo", "O passivo reconhecido é suficiente para a obrigação existente, sem omissões."]
};

var NBC = {
  "200": "NBC TA 200 — Objetivos gerais do auditor independente",
  "210": "NBC TA 210 — Concordância com os termos do trabalho",
  "230": "NBC TA 230 — Documentação de auditoria",
  "240": "NBC TA 240 — Responsabilidade do auditor em relação a fraude",
  "250": "NBC TA 250 — Consideração de leis e regulamentos",
  "260": "NBC TA 260 — Comunicação com os responsáveis pela governança",
  "265": "NBC TA 265 — Comunicação de deficiências de controle interno",
  "300": "NBC TA 300 — Planejamento da auditoria",
  "315": "NBC TA 315 — Identificação e avaliação dos riscos de distorção relevante",
  "320": "NBC TA 320 — Materialidade no planejamento e na execução",
  "330": "NBC TA 330 — Resposta do auditor aos riscos avaliados",
  "450": "NBC TA 450 — Avaliação das distorções identificadas",
  "500": "NBC TA 500 — Evidência de auditoria",
  "501": "NBC TA 501 — Evidência de auditoria: considerações específicas (estoques, litígios, segmentos)",
  "505": "NBC TA 505 — Confirmações externas",
  "510": "NBC TA 510 — Trabalhos iniciais: saldos iniciais",
  "520": "NBC TA 520 — Procedimentos analíticos",
  "530": "NBC TA 530 — Amostragem em auditoria",
  "540": "NBC TA 540 — Auditoria de estimativas contábeis e divulgações",
  "550": "NBC TA 550 — Partes relacionadas",
  "560": "NBC TA 560 — Eventos subsequentes",
  "570": "NBC TA 570 — Continuidade operacional",
  "580": "NBC TA 580 — Representações formais",
  "600": "NBC TA 600 — Auditoria de demonstrações de grupos (componentes)",
  "620": "NBC TA 620 — Utilização do trabalho de especialistas",
  "700": "NBC TA 700 — Formação da opinião e emissão do relatório"
};

var CPC = {
  "00": "CPC 00 — Estrutura Conceitual",
  "01": "CPC 01 — Redução ao valor recuperável de ativos",
  "02": "CPC 02 — Efeitos das mudanças nas taxas de câmbio",
  "03": "CPC 03 — Demonstração dos fluxos de caixa",
  "04": "CPC 04 — Ativo intangível",
  "06": "CPC 06 — Arrendamentos",
  "08": "CPC 08 — Custos de transação na emissão de títulos",
  "12": "CPC 12 — Ajuste a valor presente",
  "15": "CPC 15 — Combinação de negócios",
  "16": "CPC 16 — Estoques",
  "18": "CPC 18 — Investimento em coligada, controlada e empreendimento controlado em conjunto",
  "20": "CPC 20 — Custos de empréstimos",
  "24": "CPC 24 — Evento subsequente",
  "25": "CPC 25 — Provisões, passivos contingentes e ativos contingentes",
  "26": "CPC 26 — Apresentação das demonstrações contábeis (substituído pelo CPC 51 quando vigente)",
  "27": "CPC 27 — Ativo imobilizado",
  "29": "CPC 29 — Ativo biológico e produto agrícola",
  "31": "CPC 31 — Ativo não circulante mantido para venda e operação descontinuada",
  "32": "CPC 32 — Tributos sobre o lucro",
  "33": "CPC 33 — Benefícios a empregados",
  "36": "CPC 36 — Demonstrações consolidadas",
  "39": "CPC 39 — Instrumentos financeiros: apresentação",
  "40": "CPC 40 — Instrumentos financeiros: evidenciação",
  "41": "CPC 41 — Resultado por ação",
  "46": "CPC 46 — Mensuração do valor justo",
  "47": "CPC 47 — Receita de contrato com cliente",
  "48": "CPC 48 — Instrumentos financeiros",
  "51": "CPC 51 — Apresentação e divulgação nas demonstrações contábeis (correlato IFRS 18) — validar vigência",
  "ICPC 08": "ICPC 08 — Contabilização da proposta de pagamento de dividendos",
  "ICPC 10": "ICPC 10 — Custo atribuído (imobilizado e propriedade para investimento)",
  "ICPC 22": "ICPC 22 — Incerteza sobre tratamento de tributos sobre o lucro",
  "Lei 6.404": "Lei 6.404/1976 — Lei das Sociedades por Ações",
  "Lei 9.249": "Lei 9.249/1995 — juros sobre capital próprio (art. 9º)"
};

var TIPO_TESTE = {
  C: "Teste de controle",
  D: "Substantivo — teste de detalhe",
  A: "Substantivo — procedimento analítico"
};

function T(tp, n, obj, como, doc, comp, esp, dist, nbc, cpc) {
  return { tp: tp, n: n, obj: obj, como: como, doc: doc, comp: comp, esp: esp, dist: dist, nbc: nbc || [], cpc: cpc || [] };
}
function E(o) { LIB[o.k] = o; return o; }

/* Critérios de conclusão comuns a todas as contas (NBC TA 500, 330, 450, 230) */
var CONCL_COMUM = [
  "Todos os procedimentos planejados para a conta foram executados ou a não execução foi justificada e documentada (NBC TA 230).",
  "As evidências foram avaliadas quanto a relevância e confiabilidade: fonte externa e independente vale mais que documento interno; original vale mais que cópia (NBC TA 500).",
  "As distorções encontradas foram acumuladas, exceto as claramente triviais, e comparadas com a materialidade para execução (NBC TA 450).",
  "Os riscos avaliados no planejamento continuam válidos à luz do que foi encontrado; se não, os procedimentos foram revisados (NBC TA 330).",
  "Conclusão registrada por quem executou e revisada por outro profissional, com data."
];
/* ===================== ATIVO ===================== */
E({k:"caixa", nome:"Caixa e equivalentes de caixa", grupo:"ativo",
nat:"Dinheiro em espécie, depósitos bancários à vista e aplicações de curtíssimo prazo, de alta liquidez, prontamente conversíveis em montante conhecido de caixa e sujeitas a risco insignificante de mudança de valor.",
af:["EX","IN","EXA","DO","CL","CO","AP"],
ri:"Médio", riJ:"Conta de alta liquidez e alvo frequente de desvio, mas com evidência externa forte (extratos e confirmações bancárias). O risco sobe quando há muitas contas bancárias, saldos em moeda estrangeira ou recursos com restrição de uso.",
fr:"Médio", frJ:"Possibilidade de desvio de recursos, lançamentos de conciliação fictícios e ocultação de recursos com restrição (garantias, contas vinculadas).",
conf:[
["EX","O saldo de cada conta bancária e de cada aplicação existe na data-base e bate com o extrato ou a confirmação do banco."],
["IN","Todas as contas bancárias e aplicações da entidade (inclusive encerradas no período e mantidas no exterior) estão registradas."],
["CL","As aplicações classificadas como equivalentes atendem ao critério de curto prazo e risco insignificante; as demais vão para aplicações financeiras."],
["DO","Saldos bloqueados, dados em garantia ou vinculados a financiamentos estão identificados e divulgados."],
["CO","Depósitos em trânsito e cheques/pagamentos não compensados na data-base pertencem ao período correto."],
["MEN","Saldos em moeda estrangeira convertidos pela taxa de fechamento."]],
ess:["Extratos bancários e de aplicações na data-base (todas as contas)","Conciliações bancárias da data-base com a lista de pendências","Confirmações bancárias (circularização)","Razão contábil das contas de caixa, bancos e aplicações","Relação de contas bancárias ativas e encerradas no período"],
comp:["Extratos do mês seguinte à data-base (para testar pendências)","Contratos de aplicação com prazo e liquidez","Termos de garantia e contas vinculadas","Política de caixa e alçadas de pagamento"],
testes:[
T("C","Revisão e aprovação das conciliações bancárias","Verificar se o controle de conciliação mensal funciona e detecta diferenças.","Selecionar alguns meses do período e inspecionar as conciliações: data de preparação, assinatura de quem revisou e tratamento dado às pendências antigas.","Conciliações bancárias mensais","Data de elaboração × data de revisão; pendências do mês × meses seguintes","Conciliações feitas em até poucos dias após o fechamento, revisadas por pessoa diferente de quem movimenta o caixa.","Conciliação sem revisão, pendências que se repetem por meses ou feita pela mesma pessoa que paga.",["315","330","265"],[]),
T("D","Confirmação bancária","Obter evidência externa da existência, dos direitos e da integridade dos saldos, inclusive garantias e empréstimos não registrados.","Enviar carta de confirmação a todos os bancos com que a entidade operou no período, controlando o envio e o recebimento diretamente pelo auditor.","Cartas de confirmação bancária","Saldo confirmado × saldo contábil por conta; garantias e operações informadas pelo banco × registros","Saldos iguais ou com diferenças explicadas pela conciliação; nenhuma operação desconhecida.","Diferença não explicada, conta não registrada, garantia ou empréstimo não contabilizado.",["505","500"],["48","40"]),
T("D","Teste das pendências da conciliação","Verificar se os itens que conciliam o saldo são reais e foram regularizados.","Para a conciliação da data-base, rastrear cada pendência relevante até o extrato do mês seguinte (depósitos em trânsito, pagamentos não compensados, créditos não identificados).","Conciliação da data-base e extrato do mês seguinte","Pendência × lançamento no extrato posterior (data e valor)","Pendências compensadas em poucos dias e com documento de suporte.","Pendência sem compensação, depósito em trânsito que não aparece no mês seguinte (indício de kiting) ou ajuste sem documento.",["500","560"],[]),
T("D","Classificação dos equivalentes de caixa","Confirmar que as aplicações em equivalentes atendem ao critério de liquidez e risco.","Listar as aplicações em equivalentes e inspecionar o contrato ou extrato quanto a prazo de resgate, carência e indexador.","Extratos e contratos das aplicações","Prazo de resgate e risco de valor × critério de equivalente de caixa","Resgate imediato ou em curtíssimo prazo, sem penalidade relevante.","Aplicação com carência ou risco de valor relevante classificada como equivalente.",["500"],["03","48"]),
T("A","Expectativa de rendimento das aplicações","Avaliar a razoabilidade da receita de aplicações com o saldo médio aplicado.","Calcular saldo médio aplicado × taxa média do período (ex.: CDI) e comparar com a receita registrada.","Razão das receitas de aplicações e saldos mensais","Receita esperada × registrada","Diferença dentro do limite tolerável definido pelo auditor.","Receita muito acima ou abaixo do esperado: aplicação não registrada, saldo inflado ou erro de corte.",["520"],[])],
inc:[
["Pendência de conciliação antiga e sem documento","Ocultação de desvio ou lançamento fictício","Superavaliação de caixa e do resultado"],
["Conta bancária confirmada pelo banco e não registrada","Omissão de recursos ou de dívidas vinculadas","Integridade de ativos e passivos comprometida"],
["Saldo bloqueado ou em garantia sem divulgação","Classificação e apresentação incorretas","Liquidez apresentada acima da real"],
["Saldo de caixa físico alto e sem movimento","Lançamentos sem suporte registrados contra o caixa","Ativo inexistente"],
["Aplicação com carência classificada como equivalente","Classificação inadequada","Distorção na DFC e em indicadores de liquidez"]],
cond:["Saldo de cada conta confirmado pelo banco ou suportado por extrato obtido de forma confiável.","Conciliações sem pendência relevante não explicada.","Saldos restritos identificados e divulgados."],
nbc:["315","330","500","505","520","560"], cpc:["03","48","40","02"]});

E({k:"tvm", nome:"Títulos e valores mobiliários / aplicações financeiras", grupo:"ativo",
nat:"Aplicações financeiras que não atendem ao critério de equivalente de caixa: CDBs, títulos públicos, fundos e outros instrumentos mantidos para rentabilizar recursos.",
af:["EX","DO","MEN","CL","IN","AP"],
ri:"Médio", riJ:"Mensuração depende da classificação no CPC 48 (custo amortizado, valor justo no resultado ou em outros resultados abrangentes); o risco cresce com títulos sem mercado ativo.",
fr:"Baixo", frJ:"Custódia geralmente por terceiros, com evidência externa disponível.",
est:true,
conf:[
["EX","Os títulos existem e estão custodiados em nome da entidade."],
["MEN","O critério de mensuração segue o modelo de negócio e as características dos fluxos (CPC 48); valor justo segue a hierarquia do CPC 46."],
["CL","Separação entre circulante e não circulante pelo prazo de realização; separação de equivalentes de caixa."],
["DO","Títulos dados em garantia identificados."],
["AP","Divulgação da hierarquia do valor justo e dos riscos (CPC 40)."]],
ess:["Extratos de custódia (B3, Selic ou custodiante) na data-base","Relação analítica das aplicações com data de aplicação, vencimento, taxa e critério de mensuração","Confirmação do custodiante","Razão contábil"],
comp:["Política de investimentos","Laudo ou memória de cálculo do valor justo para títulos sem cotação","Contratos de garantia"],
testes:[
T("D","Confirmação com o custodiante","Comprovar existência e titularidade.","Solicitar confirmação diretamente ao custodiante ou obter extrato pelo acesso do auditor.","Confirmação ou extrato de custódia","Quantidade e valor por título × relação analítica × razão","Quantidades iguais e títulos em nome da entidade.","Título não confirmado, de terceiros ou com gravame não divulgado.",["505","500"],["48"]),
T("D","Recálculo da mensuração","Verificar se o saldo segue o critério do CPC 48.","Para os títulos a custo amortizado, recalcular pela taxa efetiva; para os a valor justo, comparar com cotação de mercado ou modelo.","Relação analítica, cotações da data-base, memória de cálculo","Saldo recalculado × saldo contábil","Diferença dentro do limite tolerável.","Juros não apropriados, valor justo desatualizado ou critério errado.",["540","500"],["48","46"]),
T("D","Classificação por prazo","Testar circulante × não circulante e equivalente × aplicação.","Comparar vencimento e liquidez de cada título com a classificação no balanço.","Relação analítica","Data de vencimento × grupo do balanço","Classificação consistente com o prazo.","Título de longo prazo no circulante ou vice-versa.",["500"],["26","51","03"])],
inc:[
["Título sem cotação mensurado por valor de compra antigo","Mensuração inadequada","Ativo e resultado distorcidos"],
["Rendimentos não apropriados no período","Corte e integridade","Resultado financeiro subavaliado"],
["Título dado em garantia sem divulgação","Apresentação","Liquidez superestimada"]],
cond:["Existência confirmada por fonte externa.","Mensuração recalculada sem diferença relevante.","Classificação e divulgação adequadas."],
nbc:["500","505","540","620"], cpc:["48","46","40","03"]});

E({k:"clientes", nome:"Contas a receber de clientes", grupo:"ativo",
nat:"Direitos de recebimento decorrentes de vendas a prazo, no mercado interno e externo, líquidos de perda esperada (PCE).",
af:["EX","DO","MEN","REC","CO","CL","IN"],
ri:"Alto", riJ:"Envolve reconhecimento de receita (risco presumido de fraude), estimativa de perda esperada (CPC 48), clientes em moeda estrangeira e possíveis cessões de recebíveis.",
fr:"Alto", frJ:"Receitas fictícias geram recebíveis fictícios; manipulação do corte e da provisão para perdas são formas comuns de distorção.",
est:true,
conf:[
["EX","Os títulos correspondem a vendas reais, a clientes reais."],
["DO","Recebíveis cedidos, descontados ou dados em garantia estão identificados; se a cessão transferiu riscos, saíram do balanço."],
["MEN","A perda de crédito esperada é calculada pelo modelo do CPC 48 (histórico, condições atuais e previsões)."],
["CO","Vendas do fim do período têm entrega/transferência de controle no próprio período."],
["MEN","Saldos em moeda estrangeira convertidos pela taxa de fechamento; ajuste a valor presente quando relevante."],
["CL","Parcelas com vencimento acima de 12 meses no realizável a longo prazo."]],
ess:["Relatório analítico de contas a receber por cliente e por vencimento (aging) na data-base","Razão contábil e conciliação com o relatório analítico","Respostas de confirmação de saldos (circularização)","Notas fiscais, comprovantes de entrega e documentos de exportação das vendas selecionadas","Recebimentos posteriores à data-base (extratos)","Memória de cálculo da perda de crédito esperada"],
comp:["Contratos de cessão de recebíveis e operações de risco sacado com clientes","Política de crédito e cobrança","Atas e relatórios de comitê de crédito","Relatório de devoluções e notas de crédito emitidas após a data-base"],
testes:[
T("C","Aprovação de crédito e baixa de títulos","Avaliar se vendas a prazo são aprovadas e se baixas exigem autorização.","Selecionar uma amostra de clientes novos e de baixas por perda; inspecionar a aprovação de limite e a autorização da baixa.","Cadastro de clientes, aprovações de limite, autorizações de baixa","Aprovador × alçada definida na política","Toda venda a prazo dentro de limite aprovado; baixas autorizadas.","Vendas acima do limite sem aprovação; baixa feita por quem também recebe.",["315","330","265"],[]),
T("D","Conciliação do analítico com o razão","Garantir que o relatório usado nos testes representa o saldo contábil.","Somar o aging, comparar com o razão e investigar diferenças.","Aging e razão","Total do aging × saldo contábil","Igualdade ou diferença explicada.","Diferença sem explicação: lançamentos manuais fora do sistema de faturamento.",["500"],[]),
T("D","Confirmação externa de saldos","Obter evidência de existência e de direitos.","Selecionar clientes (todos os acima da materialidade de execução + amostra do restante, NBC TA 530), enviar cartas de confirmação controladas pelo auditor e investigar divergências. Sem resposta: procedimento alternativo.","Cartas de confirmação, aging","Saldo confirmado × saldo do cliente no aging","Saldos confirmados ou diferenças explicadas por itens em trânsito.","Cliente desconhecido, saldo contestado ou ausência de resposta sem procedimento alternativo satisfatório.",["505","530","500"],["48"]),
T("D","Procedimento alternativo: recebimentos posteriores","Comprovar existência quando não há resposta de confirmação.","Rastrear os títulos selecionados até o recebimento no extrato bancário após a data-base; se não recebidos, inspecionar nota fiscal e comprovante de entrega.","Extratos do período seguinte, notas fiscais, comprovantes de entrega","Valor e cliente do título × crédito no extrato","Título recebido no valor e do pagador corretos.","Recebimento de terceiro, valor diferente ou título vencido sem cobrança.",["500","505"],[]),
T("D","Teste de corte das vendas","Verificar se vendas próximas da data-base foram registradas no período correto.","Selecionar notas emitidas nos últimos e primeiros dias ao redor da data-base e comparar a data de transferência de controle (entrega, incoterm) com a data de registro.","Notas fiscais, comprovantes de entrega, documentos de embarque","Data da transferência de controle × data contábil","Receita e recebível no período em que o controle foi transferido.","Venda registrada antes da entrega (bill-and-hold não justificado) ou devoluções relevantes logo após a data-base.",["500","330"],["47"]),
T("D","Avaliação da perda de crédito esperada","Testar a estimativa da PCE.","Entender o modelo, testar os dados de entrada (aging, histórico de perdas), recalcular e comparar com a provisão; avaliar títulos vencidos há muito tempo individualmente.","Memória de cálculo da PCE, aging, histórico de perdas","Provisão recalculada × registrada; títulos vencidos × provisão","Provisão consistente com o histórico e as condições atuais.","Títulos vencidos há longo prazo sem provisão; mudança de premissa sem justificativa.",["540","500"],["48","40"]),
T("A","Prazo médio de recebimento","Detectar variações anormais no saldo.","Calcular PMR = (saldo médio de clientes ÷ receita bruta) × dias do período e comparar com períodos anteriores e com a política de crédito.","Saldos e receita bruta","PMR atual × anterior × política","Variação explicada por mudança conhecida.","Aumento relevante sem explicação: receita fictícia, perda não reconhecida.",["520"],[])],
inc:[
["Cliente não confirma o saldo","Existência e possível receita fictícia","Superavaliação de ativo e receita"],
["Títulos vencidos há mais de um ano sem provisão","Mensuração / recuperabilidade","Ativo e resultado superavaliados"],
["Vendas do fim do período com entrega no período seguinte","Corte","Receita antecipada"],
["Recebíveis cedidos com retenção de riscos baixados do balanço","Direitos e obrigações","Ativo e passivo subavaliados"],
["Notas de crédito relevantes emitidas logo após a data-base","Corte / ocorrência","Receita superavaliada"]],
cond:["Existência suportada por confirmações ou recebimentos posteriores.","Corte testado sem exceção relevante.","PCE razoável frente ao histórico e às condições atuais.","Analítico conciliado com o razão."],
nbc:["240","315","330","500","505","520","530","540","560"], cpc:["47","48","40","02","12"]});

E({k:"estoques", nome:"Estoques", grupo:"ativo",
nat:"Produtos acabados, em elaboração, matérias-primas, materiais de manutenção e produto agrícola colhido (ex.: madeira), mensurados ao menor entre custo e valor realizável líquido.",
af:["EX","MEN","IN","CO","DO","CL","REC"],
ri:"Alto", riJ:"Saldo relevante, custeio por absorção com rateios, estoques em múltiplas unidades e de terceiros, e produto agrícola transferido do ativo biológico a valor justo menos despesa de venda (CPC 29).",
fr:"Médio", frJ:"Contagem inflada, estoques obsoletos não baixados e manipulação de custo são riscos típicos.",
est:true,
conf:[
["EX","As quantidades existem fisicamente nas unidades e em poder de terceiros."],
["MEN","Custo unitário correto (custo médio/PEPS), rateio dos custos indiretos com base na capacidade normal e menor entre custo e valor realizável líquido."],
["REC","Itens obsoletos, danificados ou de giro lento estão provisionados."],
["CO","Entradas e saídas próximas da data-base no período correto."],
["DO","Estoques de terceiros em poder da entidade excluídos; estoques da entidade em terceiros incluídos."],
["MEN","Produto agrícola colhido entra no estoque pelo valor justo menos despesa de venda no ponto de colheita (CPC 29)."]],
ess:["Inventário físico (listagens de contagem) e instruções de inventário","Relatório de posição de estoques valorizado na data-base","Memória de cálculo do custo de produção e rateios","Análise do valor realizável líquido e de itens de baixo giro","Notas fiscais de entrada e saída próximas da data-base","Confirmações de estoques em poder de terceiros"],
comp:["Relatórios de ordens de produção","Política de provisão para obsolescência","Laudo do valor justo do produto agrícola na colheita","Relatórios de perdas e quebras"],
testes:[
T("C","Observação do inventário físico","Avaliar se o processo de contagem da entidade é confiável.","Comparecer à contagem (NBC TA 501), observar instruções, segregação, controle de etiquetas e contagens cegas; fazer contagens de teste nas duas direções (lista → físico e físico → lista).","Instruções de inventário, listagens de contagem","Quantidade contada pelo auditor × listagem da entidade","Diferenças irrelevantes e tratadas antes do fechamento.","Diferenças frequentes, áreas não contadas, itens sem etiqueta.",["501","500","330"],["16"]),
T("D","Roll-forward/back da contagem para a data-base","Garantir que a contagem leva ao saldo da data-base quando o inventário ocorreu em outra data.","Partir das quantidades contadas e aplicar entradas e saídas documentadas até a data-base.","Listagem de contagem, notas de entrada e saída","Quantidade calculada × posição de estoque na data-base","Diferenças irrelevantes.","Movimentações sem documento ou diferença relevante.",["501","500"],[]),
T("D","Teste de custo unitário","Verificar a mensuração ao custo.","Para uma amostra de itens, recalcular o custo a partir das notas de compra (matéria-prima) ou da ficha de custo (produção), incluindo rateio de custos indiretos.","Notas fiscais de compra, fichas de custo, mapa de rateio","Custo recalculado × custo no relatório","Diferenças dentro do limite tolerável.","Custos de ociosidade ativados, rateio arbitrário, custo desatualizado.",["500","530"],["16"]),
T("D","Valor realizável líquido","Testar se nenhum item está acima do que se espera recuperar.","Comparar o custo de uma amostra com o preço de venda após a data-base menos custos de completar e vender; revisar itens sem movimento.","Notas de venda posteriores, relatório de giro","Custo × valor realizável líquido","Custo menor ou provisão constituída.","Itens com preço de venda menor que o custo sem provisão.",["540","500"],["16"]),
T("D","Corte de entradas e saídas","Testar o registro no período correto.","Selecionar as últimas e primeiras notas de entrada e saída ao redor da data-base e comparar com a movimentação física e o registro contábil.","Notas fiscais, recebimentos e expedições","Data do documento × data da movimentação × período contábil","Registro no período da transferência de controle.","Mercadoria recebida e não registrada; saída sem baixa do estoque.",["500"],["16"]),
T("A","Giro e margem por linha","Detectar estoques obsoletos ou custos distorcidos.","Calcular giro (CPV ÷ estoque médio) e margem bruta por linha e comparar com períodos anteriores.","Relatório de estoques, CPV","Indicadores atuais × anteriores","Variações explicadas.","Queda de giro sem provisão; margem anormal.",["520"],[])],
inc:[
["Diferença entre contagem e registro não ajustada","Existência","Ativo e resultado superavaliados"],
["Itens parados sem provisão","Recuperabilidade","Estoque acima do valor recuperável"],
["Custos de ociosidade incluídos no estoque","Mensuração","Resultado superavaliado"],
["Estoque de terceiros incluído no saldo","Direitos e obrigações","Ativo inexistente"],
["Produto agrícola sem valor justo na colheita","Mensuração (CPC 29)","Distorção entre estoque, CPV e variação do valor justo"]],
cond:["Contagem observada ou procedimento alternativo satisfatório (NBC TA 501).","Custo unitário e valor realizável líquido testados sem exceção relevante.","Corte testado.","Estoques em terceiros confirmados."],
nbc:["315","330","500","501","520","530","540","620"], cpc:["16","29","01"]});

E({k:"impostos_rec", nome:"Impostos e contribuições a recuperar / compensar", grupo:"ativo",
nat:"Créditos tributários (ICMS, PIS, COFINS, IPI, IRPJ/CSLL antecipados, retenções) que serão compensados com débitos futuros ou restituídos.",
af:["EX","MEN","REC","CL","DO"],
ri:"Alto", riJ:"Créditos dependem de interpretação da legislação, de documentação fiscal e da capacidade de compensação futura; créditos de exportação de ICMS acumulados podem ter realização lenta.",
fr:"Médio", frJ:"Créditos indevidos aproveitados (ex.: sobre itens sem direito a crédito) e créditos judiciais reconhecidos antes de trânsito em julgado.",
est:true,
conf:[
["EX","Cada crédito tem base em documento fiscal ou decisão e consta nas obrigações acessórias (SPED, PER/DCOMP)."],
["MEN","Créditos extemporâneos e judiciais reconhecidos somente quando praticamente certos; atualização pela Selic quando aplicável."],
["REC","Há capacidade real de compensação (débitos futuros, transferência a terceiros ou restituição)."],
["CL","Parcela que só será realizada após 12 meses classificada no longo prazo."],
["AP","IR/CS a recuperar separado dos demais tributos; tratamento incerto avaliado pela ICPC 22."]],
ess:["Relação analítica dos créditos por tributo, origem e expectativa de realização","Apurações fiscais e SPED Fiscal / EFD-Contribuições da data-base","PER/DCOMP transmitidos e despachos","Decisões judiciais e pareceres jurídicos para créditos judiciais","Estudo de realização (projeção de compensação)"],
comp:["Notas fiscais de entrada amostradas","Pedidos de transferência de crédito de ICMS a terceiros","Laudos técnicos de créditos extemporâneos"],
testes:[
T("D","Conciliação com as obrigações fiscais","Comprovar a existência dos créditos.","Confrontar o saldo por tributo com o saldo credor das apurações (SPED) e com os PER/DCOMP.","Relação analítica, SPED, PER/DCOMP","Saldo contábil × saldo credor das apurações","Saldos iguais ou diferenças explicadas.","Crédito contábil sem correspondência nas obrigações acessórias.",["500","250"],["32"]),
T("D","Teste da origem dos créditos","Verificar se os créditos são legítimos.","Selecionar créditos (por valor e risco) e inspecionar notas fiscais e a regra que dá direito ao crédito.","Notas fiscais, legislação aplicável","Base do crédito × legislação","Crédito com base legal e documento.","Crédito sobre item sem direito, sem nota ou de período prescrito.",["500","530","250"],[]),
T("D","Avaliação da recuperabilidade","Testar se o crédito será realizado.","Analisar o estudo de realização: compare a projeção de débitos com o histórico de compensação; para créditos judiciais, ler a decisão e o parecer.","Estudo de realização, decisões, pareceres","Crédito × capacidade de compensação projetada","Realização demonstrada dentro de prazo razoável; crédito judicial com trânsito em julgado.","Acúmulo crescente sem compensação; crédito judicial sem decisão final.",["540","500"],["25","32","ICPC 22"]),
T("A","Evolução dos créditos","Identificar acúmulo anormal.","Comparar saldos por tributo entre períodos e com o volume de compras e exportações.","Saldos e volumes","Variação do crédito × variação da operação","Variação coerente com a operação.","Crédito crescendo sem compensação.",["520"],[])],
inc:[
["Crédito sem correspondência no SPED","Existência","Ativo inexistente e risco fiscal"],
["Crédito judicial reconhecido sem trânsito em julgado","Mensuração (ativo contingente)","Ativo e resultado superavaliados"],
["Crédito acumulado sem perspectiva de uso","Recuperabilidade","Ativo superavaliado; necessidade de provisão"],
["Crédito tomado sobre operação sem direito","Leis e regulamentos","Passivo fiscal oculto com multa"]],
cond:["Créditos conciliados com obrigações acessórias.","Origem testada em amostra.","Recuperabilidade demonstrada."],
nbc:["250","315","330","500","530","540"], cpc:["32","25","ICPC 22","01"]});

E({k:"mantidos_venda", nome:"Ativos não circulantes mantidos para venda", grupo:"ativo",
nat:"Ativos cujo valor será recuperado principalmente por venda e não pelo uso, disponíveis para venda imediata e com venda altamente provável em até 12 meses.",
af:["EX","CL","MEN","AP","IN"],
ri:"Médio", riJ:"Classificação depende de julgamento da administração; mensuração pelo menor entre valor contábil e valor justo menos despesa de venda.",
fr:"Baixo", frJ:"Risco maior de classificação para melhorar indicadores do que de fraude direta.",
est:true,
conf:[
["CL","Critérios do CPC 31 atendidos: plano aprovado, busca ativa de comprador, preço razoável, venda esperada em 12 meses."],
["MEN","Menor entre valor contábil e valor justo menos despesa de venda; depreciação suspensa."],
["IN","Saldo zero: confirmar que não existe plano de venda que exigiria a classificação."],
["AP","Divulgação separada e, se for o caso, operação descontinuada."]],
ess:["Atas aprovando o plano de venda","Propostas, contratos ou cartas de intenção","Avaliação do valor justo","Razão contábil"],
comp:["Laudos de avaliação","Comunicados ao mercado"],
testes:[
T("D","Teste dos critérios de classificação","Verificar se a classificação atende ao CPC 31.","Ler atas e documentos do processo de venda e confrontar com cada critério.","Atas, propostas, contratos","Fatos documentados × critérios do CPC 31","Todos os critérios atendidos.","Classificação sem plano aprovado ou venda pouco provável.",["500","540"],["31"]),
T("D","Mensuração","Testar o menor entre contábil e valor justo menos despesa de venda.","Comparar valor contábil com propostas recebidas ou laudo, deduzindo despesas de venda.","Laudo, propostas","Valor contábil × valor justo menos despesa de venda","Perda reconhecida quando o valor justo for menor.","Ativo mantido acima do valor de venda.",["540"],["31","46"]),
T("D","Integridade (saldo zero)","Confirmar que não há ativos que deveriam estar classificados aqui.","Indagar a administração e ler atas do período sobre decisões de venda de unidades, terras ou participações.","Atas e representação formal","Decisões de venda × classificação","Nenhum plano de venda pendente de classificação.","Venda aprovada e não reclassificada.",["500","580"],["31"])],
inc:[
["Venda aprovada sem reclassificação","Classificação","Apresentação inadequada e depreciação indevida"],
["Ativo mantido acima do valor de venda","Mensuração","Perda não reconhecida"]],
cond:["Classificação e mensuração aderentes ao CPC 31 ou ausência de planos de venda confirmada."],
nbc:["500","540","580"], cpc:["31","46"]});

E({k:"derivativos", nome:"Instrumentos financeiros derivativos", grupo:"ativo",
nat:"Contratos cujo valor deriva de câmbio, juros ou commodities (swaps, NDFs, opções, zero-cost collars), usados principalmente para proteção (hedge) de receitas em moeda estrangeira e da dívida.",
af:["EX","MEN","CL","AP","DO","IN"],
ri:"Crítico", riJ:"Valor justo calculado por modelos (nível 2 ou 3), contabilidade de hedge com testes de eficácia e documentação formal, e alta sensibilidade a câmbio e juros. Saldos ativos e passivos relevantes.",
fr:"Médio", frJ:"Contratos não registrados, mensuração enviesada e designação de hedge feita depois do fato.",
est:true,
conf:[
["EX","Cada contrato existe e é confirmado pela contraparte."],
["IN","Todos os contratos vigentes estão registrados (confirmações bancárias e B3)."],
["MEN","Valor justo calculado com dados observáveis de mercado na data-base (CPC 46)."],
["AP","Contabilidade de hedge: documentação na designação, relação econômica, efetividade, e parcela efetiva em outros resultados abrangentes (hedge de fluxo de caixa)."],
["CL","Separação entre circulante e não circulante pelos vencimentos; com CPC 51, resultado de derivativos que protegem a receita pode ir para a categoria operacional."]],
ess:["Relação de contratos vigentes (notional, vencimento, taxas, contraparte)","Confirmações das contrapartes e da B3","Memória de cálculo do valor justo","Documentação de designação de hedge e testes de efetividade","Política de gestão de riscos financeiros aprovada"],
comp:["Curvas de mercado na data-base (B3, Bacen)","Atas do comitê financeiro","Análise de sensibilidade divulgada"],
testes:[
T("C","Aprovação e monitoramento das operações","Avaliar se as operações seguem a política de riscos.","Selecionar contratos e verificar aprovação conforme alçada e aderência aos limites da política.","Política de riscos, aprovações","Operação × limites e alçadas","Todas as operações aprovadas e dentro dos limites.","Operação especulativa ou sem aprovação.",["315","330","265"],["40"]),
T("D","Confirmação com contrapartes","Comprovar existência e integridade.","Confirmar todos os contratos vigentes com os bancos e a B3 e comparar termos com a relação da entidade.","Confirmações, relação de contratos","Termos confirmados × registrados","Termos idênticos; nenhum contrato omitido.","Contrato não registrado ou termos divergentes.",["505","500"],["48"]),
T("D","Recálculo independente do valor justo","Testar a estimativa de valor justo.","Recalcular uma amostra com curvas de mercado da data-base, se necessário com especialista do auditor (NBC TA 620).","Memória de cálculo, curvas de mercado","Valor recalculado × registrado","Diferença dentro do limite tolerável.","Premissas fora de mercado ou modelo inadequado.",["540","620"],["46","48"]),
T("D","Teste da contabilidade de hedge","Verificar se os requisitos foram cumpridos e se o reflexo no PL e no resultado está correto.","Inspecionar a documentação na data de designação, os testes de efetividade e a movimentação do hedge de fluxo de caixa entre PL e resultado.","Documentação de hedge, razão do PL (ajustes de avaliação patrimonial)","Parcela efetiva no PL × parcela inefetiva no resultado","Documentação contemporânea e reclassificações corretas.","Designação retroativa, ineficácia não reconhecida.",["540","500"],["48","40"])],
inc:[
["Contrato confirmado pelo banco e não registrado","Integridade","Passivo/ativo e resultado omitidos"],
["Valor justo com curva desatualizada","Mensuração","Distorção relevante em ativo, passivo, PL e resultado"],
["Hedge sem documentação formal na designação","Apresentação","Variação toda deveria ir ao resultado"],
["Resultado de hedge de receita classificado como financeiro sob CPC 51","Classificação","Distorção entre categorias da DRE"]],
cond:["Contratos confirmados.","Valor justo recalculado dentro do tolerável.","Requisitos de hedge atendidos e divulgação adequada (CPC 40)."],
nbc:["315","330","500","505","540","620"], cpc:["48","46","40","39","51"]});

E({k:"ir_diferido", nome:"IR e CS diferidos", grupo:"ativo",
nat:"Tributos sobre o lucro a recuperar ou pagar no futuro, originados de diferenças temporárias entre base contábil e fiscal, prejuízos fiscais e base negativa.",
af:["EX","MEN","REC","CL","AP"],
ri:"Alto", riJ:"Depende de projeções de lucro tributável (ativo) e de mapeamento completo das diferenças temporárias, como valor justo de ativos biológicos e custo atribuído.",
fr:"Médio", frJ:"Projeções otimistas para sustentar ativo fiscal diferido.",
est:true,
conf:[
["EX","Cada diferença temporária está identificada e documentada no controle fiscal (LALUR/LACS, e-Lalur)."],
["MEN","Alíquotas aplicadas são as esperadas na realização."],
["REC","Ativo diferido reconhecido só até o lucro tributável futuro provável."],
["AP","Compensação entre ativo e passivo apenas quando permitido (mesma autoridade e entidade); tratamento incerto pela ICPC 22."]],
ess:["Mapa das diferenças temporárias, prejuízos e base negativa","e-Lalur/e-Lacs e ECF","Projeções de lucro tributável aprovadas","Memória de cálculo do diferido"],
comp:["Plano de negócios","Pareceres sobre tratamentos fiscais incertos"],
testes:[
T("D","Recálculo do diferido","Validar o saldo.","Recalcular aplicando a alíquota às diferenças do mapa e conciliar a movimentação do período com resultado, PL e outros resultados abrangentes.","Mapa de diferenças, e-Lalur","Saldo recalculado × contábil","Diferença dentro do tolerável.","Diferença omitida ou alíquota incorreta.",["500"],["32"]),
T("D","Teste das projeções de lucro tributável","Avaliar a recuperabilidade do ativo diferido.","Comparar premissas (crescimento, margem, câmbio) com dados históricos e com o orçamento aprovado; avaliar precisão de projeções passadas.","Projeções, orçamento, resultados históricos","Premissas × histórico","Premissas razoáveis e consistentes com o teste de impairment.","Projeções descoladas do histórico.",["540"],["32","01"]),
T("A","Taxa efetiva","Testar a coerência entre despesa de IR/CS e resultado.","Reconciliar a alíquota nominal com a efetiva e analisar cada item reconciliador.","DRE, nota de IR/CS","Taxa efetiva × nominal","Diferenças explicadas por itens permanentes conhecidos.","Item não explicado.",["520"],["32"])],
inc:[
["Ativo diferido sem projeção que o sustente","Recuperabilidade","Ativo e resultado superavaliados"],
["Diferença temporária do valor justo do ativo biológico não registrada","Integridade","Passivo diferido subavaliado"],
["Compensação indevida de ativo com passivo","Apresentação","Balanço com saldos líquidos indevidos"]],
cond:["Mapa conciliado e saldo recalculado.","Recuperabilidade suportada por projeções razoáveis.","Taxa efetiva conciliada."],
nbc:["500","540","520","250"], cpc:["32","ICPC 22","01"]});

E({k:"dep_judiciais", nome:"Depósitos judiciais", grupo:"ativo",
nat:"Valores depositados em juízo para discutir causas tributárias, trabalhistas ou cíveis, recuperáveis conforme o desfecho dos processos.",
af:["EX","MEN","DO","AP"],
ri:"Médio", riJ:"Existência comprovável por guias e extratos judiciais, mas a recuperabilidade depende do desfecho dos processos e da relação com as provisões.",
fr:"Baixo", frJ:"Baixa possibilidade de fraude; maior risco de erro de atualização e de baixa.",
conf:[
["EX","Cada depósito tem guia e consta no extrato da conta judicial."],
["MEN","Atualização monetária reconhecida conforme o índice da conta judicial."],
["DO","Depósitos levantados ou convertidos em renda foram baixados."],
["AP","Apresentação separada da provisão, salvo quando permitida a compensação."]],
ess:["Relação de depósitos por processo","Guias de depósito e extratos das contas judiciais","Relatório dos advogados (carta de circularização)","Razão contábil"],
comp:["Decisões de levantamento ou conversão em renda"],
testes:[
T("D","Inspeção de guias e extratos judiciais","Comprovar existência.","Para uma amostra, comparar valor e processo da relação com a guia e o extrato judicial.","Guias, extratos judiciais","Valor da relação × extrato","Valores iguais e processo ativo.","Depósito sem extrato ou já levantado.",["500","530"],[]),
T("D","Cruzamento com a carta dos advogados","Identificar depósitos de processos encerrados.","Confrontar a relação de depósitos com a situação de cada processo informada pelos advogados (NBC TA 501).","Carta de circularização dos advogados","Processo do depósito × situação do processo","Depósitos ligados a processos ativos.","Processo encerrado com depósito ainda registrado.",["501","505"],["25"])],
inc:[
["Depósito de processo perdido ainda no ativo","Existência","Ativo superavaliado"],
["Atualização monetária não registrada","Mensuração","Ativo e resultado subavaliados"]],
cond:["Depósitos suportados por extratos e ligados a processos ativos."],
nbc:["500","501","505","530"], cpc:["25"]});

E({k:"investimentos", nome:"Investimentos (participações societárias)", grupo:"ativo",
nat:"Participações em coligadas, controladas em conjunto e outras sociedades, avaliadas por equivalência patrimonial ou como instrumento financeiro.",
af:["EX","MEN","DO","REC","AP"],
ri:"Médio", riJ:"Depende de demonstrações da investida e de ajustes de práticas; risco de impairment.",
fr:"Baixo", frJ:"Risco moderado em transações com partes relacionadas.",
est:true,
conf:[
["DO","Participação comprovada por contrato social, livro de ações ou extrato do escriturador."],
["MEN","Equivalência calculada sobre demonstrações da investida da mesma data-base, com práticas uniformes e eliminação de lucros não realizados."],
["REC","Indícios de impairment avaliados."],
["AP","Partes relacionadas divulgadas (NBC TA 550)."]],
ess:["Demonstrações contábeis das investidas (preferencialmente auditadas)","Cálculo da equivalência patrimonial","Contratos sociais/estatutos e acordos de acionistas","Razão contábil"],
comp:["Relatório do auditor da investida","Atas de distribuição de dividendos da investida"],
testes:[
T("D","Recálculo da equivalência","Testar a mensuração.","Aplicar o percentual de participação ao PL da investida ajustado e comparar com o saldo e com o resultado de equivalência.","Demonstrações da investida, cálculo da entidade","Valor recalculado × contábil","Diferença dentro do tolerável.","Demonstração desatualizada ou ajuste de prática omitido.",["500","600"],["18"]),
T("D","Titularidade","Comprovar direitos.","Inspecionar documentos societários e acordos.","Contrato social, livro de ações","Percentual documentado × usado no cálculo","Percentuais iguais.","Participação diferente ou gravada.",["500"],["18","36"])],
inc:[
["Equivalência sobre balancete não revisado","Mensuração","Erro no investimento e no resultado"],
["Dividendos recebidos não baixados do investimento","Exatidão","Investimento superavaliado"]],
cond:["Equivalência recalculada e titularidade comprovada."],
nbc:["500","550","600"], cpc:["18","36","01"]});

E({k:"imobilizado", nome:"Ativo imobilizado", grupo:"ativo",
nat:"Fábricas, máquinas, terras, edificações e obras em andamento usadas na produção, registrados ao custo (ou custo atribuído) menos depreciação acumulada e perdas por impairment.",
af:["EX","DO","MEN","IN","CL","REC"],
ri:"Alto", riJ:"Saldo mais relevante do ativo, com grandes projetos de capital, capitalização de juros (CPC 20), vidas úteis estimadas e custo atribuído de terras (ICPC 10).",
fr:"Médio", frJ:"Capitalização indevida de despesas para inflar o resultado.",
est:true,
conf:[
["EX","Os bens existem e estão em uso."],
["DO","Os bens são da entidade (escrituras, notas, contratos)."],
["MEN","Adições capitalizadas atendem à definição de ativo; juros capitalizados em ativos qualificáveis; depreciação pela vida útil revisada."],
["IN","Baixas e vendas registradas."],
["CL","Obras em andamento transferidas para operação na data de início de uso."],
["REC","Teste de impairment quando há indicativo (CPC 01)."]],
ess:["Movimentação do imobilizado (saldo inicial, adições, baixas, depreciação, transferências)","Notas fiscais e contratos das adições selecionadas","Relatório de obras em andamento","Cálculo da depreciação e estudo de vida útil","Escrituras e matrículas de imóveis e terras"],
comp:["Inventário físico de bens","Cálculo de juros capitalizados","Teste de impairment da administração","Laudos do custo atribuído (ICPC 10)"],
testes:[
T("C","Autorização de investimentos (capex)","Verificar se adições são aprovadas.","Para uma amostra de projetos, inspecionar aprovação do orçamento e das medições.","Orçamentos aprovados, medições","Valor gasto × aprovado","Gastos dentro do aprovado.","Gasto relevante sem aprovação.",["315","330"],[]),
T("D","Teste das adições","Verificar ocorrência e capitalização correta.","Selecionar adições (todas acima da materialidade de execução e amostra do restante) e inspecionar nota fiscal, contrato e natureza do gasto.","Notas fiscais, contratos, medições","Natureza do gasto × critério de capitalização","Gastos que aumentam benefício futuro.","Manutenção ou despesa capitalizada.",["500","530"],["27"]),
T("D","Inspeção física","Comprovar existência das adições relevantes.","Visitar unidades e inspecionar bens adicionados e obras declaradas.","Relação de adições","Bem registrado × bem observado","Bem existe e está em uso ou em construção.","Bem não localizado.",["500"],["27"]),
T("D","Recálculo da depreciação","Testar a mensuração.","Recalcular a depreciação por classe (saldo × taxa) e comparar; avaliar a revisão das vidas úteis.","Cálculo da depreciação, estudo de vida útil","Depreciação recalculada × registrada","Diferença dentro do tolerável.","Bens totalmente depreciados ainda em uso em grande volume (vida útil subestimada).",["520","540"],["27"]),
T("D","Juros capitalizados","Testar o CPC 20.","Recalcular os juros capitalizados (gastos qualificáveis × taxa de captação) e verificar a interrupção na entrada em operação.","Cálculo de juros, relatório de obras","Juros recalculados × capitalizados","Capitalização limitada ao período de construção.","Capitalização após início de operação.",["500","540"],["20"]),
T("D","Baixas e vendas","Testar integridade.","Inspecionar notas de venda e laudos de sucata e confirmar que custo e depreciação foram baixados.","Notas de venda, razão","Baixa contábil × documento","Baixas registradas com ganho/perda calculado.","Venda sem baixa.",["500"],["27"])],
inc:[
["Despesa de manutenção capitalizada","Mensuração/ocorrência","Ativo e lucro superavaliados"],
["Obra concluída ainda em andamento","Classificação","Depreciação não iniciada"],
["Juros capitalizados após a entrada em operação","Mensuração","Resultado financeiro subavaliado"],
["Bem vendido sem baixa","Existência","Ativo superavaliado"]],
cond:["Movimentação conciliada com o razão.","Adições e baixas testadas.","Depreciação e juros capitalizados recalculados.","Indicativos de impairment avaliados."],
nbc:["315","330","500","520","530","540"], cpc:["27","20","01","ICPC 10"]});

E({k:"biologico", nome:"Ativos biológicos (florestas)", grupo:"ativo",
nat:"Florestas de pinus e eucalipto em formação, mensuradas ao valor justo menos despesas de venda, com a variação reconhecida no resultado (CPC 29). A terra fica no imobilizado.",
af:["EX","MEN","DO","AP"],
ri:"Crítico", riJ:"Estimativa complexa por fluxo de caixa descontado com premissas de preço da madeira, produtividade, taxa de desconto e custos; alto impacto no resultado.",
fr:"Médio", frJ:"Premissas podem ser enviesadas para gerar ganho de valor justo.",
est:true,
conf:[
["EX","As áreas plantadas existem (inventário florestal, georreferenciamento)."],
["MEN","Modelo de valor justo coerente com o CPC 29 e o CPC 46 (nível 3), com premissas suportadas."],
["DO","Florestas em áreas próprias e arrendadas identificadas."],
["AP","Divulgação das premissas e análise de sensibilidade."]],
ess:["Laudo de avaliação do valor justo e modelo de cálculo","Inventário florestal (área, idade, volume)","Premissas: preços da madeira, produtividade, taxa de desconto, custos","Movimentação do saldo (plantio, exaustão, variação do valor justo)"],
comp:["Relatórios de mercado de preços de madeira","Contratos de arrendamento de terras e parcerias","Relatório do especialista da administração"],
testes:[
T("D","Avaliação do especialista e do modelo","Verificar competência e objetividade de quem calcula e se o modelo é adequado.","Avaliar o especialista da administração (NBC TA 500) e envolver especialista do auditor (NBC TA 620) para revisar o modelo.","Laudo, modelo","Metodologia × CPC 29 e CPC 46","Modelo de fluxo de caixa descontado adequado.","Modelo inconsistente ou especialista sem independência.",["500","540","620"],["29","46"]),
T("D","Teste das premissas","Desafiar as premissas mais sensíveis.","Comparar preços com dados de mercado independentes, produtividade com o inventário florestal e taxa de desconto com o custo de capital do setor; fazer análise de sensibilidade.","Premissas, fontes externas","Premissa × fonte independente","Premissas dentro de faixa razoável.","Preço ou produtividade fora do mercado; mudança de premissa sem razão.",["540"],["29","46"]),
T("D","Testes da base física","Comprovar área e volume usados no modelo.","Confrontar a área do modelo com o inventário florestal e mapas; visitar amostra de talhões.","Inventário florestal, mapas","Área do modelo × inventário","Áreas iguais.","Áreas colhidas ainda no modelo.",["500","501"],["29"]),
T("A","Coerência da variação do valor justo","Testar razoabilidade do ganho/perda reconhecido.","Explicar a variação do período por efeito preço, volume, custos e taxa.","Movimentação do saldo","Variação explicada × registrada","Variação explicada pelas premissas.","Ganho sem explicação.",["520"],["29"])],
inc:[
["Premissa de preço acima do mercado","Mensuração","Ativo e resultado superavaliados"],
["Área colhida não baixada do modelo","Existência","Ativo superavaliado"],
["Exaustão inconsistente com o volume colhido","Exatidão","Distorção entre CPV e ativo"]],
cond:["Modelo e premissas desafiados com apoio de especialista.","Base física conciliada.","Divulgação de premissas e sensibilidade adequada."],
nbc:["315","330","500","501","540","620"], cpc:["29","46"]});

E({k:"direito_uso", nome:"Ativo de direito de uso", grupo:"ativo",
nat:"Direito de usar bens arrendados (terras para florestas, imóveis, máquinas, veículos) durante o prazo do arrendamento, reconhecido junto com o passivo de arrendamento (CPC 06).",
af:["EX","MEN","IN","DO"],
ri:"Médio", riJ:"Envolve julgamento sobre prazo, taxa incremental de empréstimo e remensurações por reajuste.",
fr:"Baixo", frJ:"Risco maior de erro do que de fraude.",
est:true,
conf:[
["IN","Todos os contratos que contêm arrendamento foram identificados."],
["MEN","Mensuração inicial pelo passivo + custos diretos; amortização pelo prazo; remensurações por reajuste."],
["DO","Contratos vigentes e assinados."],
["REC","Impairment considerado junto com a unidade geradora de caixa."]],
ess:["Relação de contratos de arrendamento com prazos, pagamentos e taxas","Contratos selecionados","Memória de cálculo do direito de uso e da amortização"],
comp:["Contratos de serviços e parceria agrícola (para avaliar se contêm arrendamento)","Cálculo da taxa incremental"],
testes:[
T("D","Integridade dos contratos","Identificar arrendamentos não registrados.","Revisar despesas de aluguel, contratos de parceria e serviços buscando ativos identificados controlados pela entidade.","Razão de despesas, contratos","Contratos com arrendamento × relação","Todos os contratos estão na relação.","Contrato com ativo identificado fora do CPC 06.",["500"],["06"]),
T("D","Recálculo","Testar mensuração e amortização.","Para uma amostra, recalcular valor inicial e amortização acumulada.","Contratos, memória","Valor recalculado × contábil","Diferença dentro do tolerável.","Prazo ou taxa incorretos.",["500","540","530"],["06"])],
inc:[
["Contrato de parceria agrícola com arrendamento não reconhecido","Integridade","Ativo e passivo subavaliados"],
["Reajuste não remensurado","Mensuração","Ativo e passivo desatualizados"]],
cond:["Relação de contratos completa e cálculos recalculados."],
nbc:["500","530","540"], cpc:["06","01"]});

E({k:"intangivel", nome:"Ativo intangível", grupo:"ativo",
nat:"Ágio de aquisições, softwares, marcas, relacionamento com clientes e outros ativos sem substância física.",
af:["EX","MEN","REC","DO"],
ri:"Médio", riJ:"Ágio exige teste anual de impairment; capitalização de desenvolvimento exige critérios do CPC 04.",
fr:"Baixo", frJ:"Risco de capitalização indevida de gastos.",
est:true,
conf:[
["EX","Cada intangível tem documento de aquisição ou desenvolvimento."],
["MEN","Amortização pela vida útil definida; ágio sem amortização e com teste anual."],
["REC","Teste de impairment do ágio e quando houver indicativo."]],
ess:["Movimentação do intangível","Contratos e notas de aquisição","Teste de impairment do ágio (CPC 01)","Laudo de alocação do preço de compra (quando houver aquisição)"],
comp:["Projetos de software com gastos capitalizados"],
testes:[
T("D","Teste das adições","Verificar critério de capitalização.","Inspecionar documentos de adições relevantes e testar critérios do CPC 04.","Notas, contratos, apontamentos de horas","Gasto × critério de reconhecimento","Gasto elegível.","Pesquisa ou manutenção capitalizadas.",["500"],["04"]),
T("D","Revisão do teste de impairment","Avaliar recuperabilidade do ágio.","Testar premissas do fluxo de caixa descontado (crescimento, margens, taxa) e a sensibilidade.","Teste de impairment","Valor recuperável × contábil","Folga razoável ou perda reconhecida.","Premissas otimistas sem suporte.",["540"],["01","15"])],
inc:[
["Ágio sem teste anual","Recuperabilidade","Possível perda não reconhecida"],
["Gastos de manutenção de software capitalizados","Mensuração","Ativo e lucro superavaliados"]],
cond:["Adições testadas e impairment avaliado."],
nbc:["500","540"], cpc:["04","01","15"]});

E({k:"outros_ativos", nome:"Outros ativos", grupo:"ativo",
nat:"Conta residual que agrupa adiantamentos a fornecedores e empregados, despesas antecipadas, créditos diversos e outros valores a receber.",
af:["EX","CL","REC","IN"],
ri:"Médio", riJ:"Conta residual tende a acumular itens sem análise e classificações inadequadas; o risco depende da composição.",
fr:"Médio", frJ:"Contas genéricas podem esconder lançamentos sem suporte.",
conf:[
["EX","A composição analítica existe e cada item relevante tem documento."],
["CL","Itens relevantes não deveriam estar em conta específica (ex.: partes relacionadas, impostos)."],
["REC","Adiantamentos antigos serão realizados (entrega do bem/serviço)."]],
ess:["Composição analítica do saldo","Documentos dos itens relevantes (contratos, comprovantes)","Razão contábil"],
comp:["Aging dos adiantamentos","Contratos com partes relacionadas"],
testes:[
T("D","Abertura e análise da composição","Entender o que compõe o saldo.","Obter a composição, somar, conciliar com o razão e classificar por natureza; itens relevantes recebem teste de detalhe.","Composição analítica, razão","Soma da composição × razão","Composição conciliada e itens identificados.","Saldo sem composição ou itens antigos sem explicação.",["500"],["00"]),
T("D","Teste dos itens relevantes","Comprovar existência e recuperabilidade.","Inspecionar documentos e verificar realização após a data-base.","Documentos de suporte, extratos posteriores","Item × documento × realização posterior","Itens suportados e realizados.","Adiantamento sem entrega há longo prazo.",["500","530"],["48"])],
inc:[
["Saldo residual sem composição","Existência","Ativo sem suporte"],
["Adiantamento a parte relacionada sem divulgação","Apresentação","Divulgação incompleta (NBC TA 550)"]],
cond:["Composição conciliada e itens relevantes testados."],
nbc:["500","530","550"], cpc:["00","48"]});
/* ===================== PASSIVO ===================== */
E({k:"emprestimos", nome:"Empréstimos, financiamentos e debêntures", grupo:"passivo",
nat:"Captações em bancos, agências de fomento, mercado de capitais (debêntures, bonds) e créditos de exportação, em reais e moeda estrangeira, mensuradas ao custo amortizado.",
af:["IN","EXA","MEN","CL","DO","AP"],
ri:"Alto", riJ:"Saldo de dívida mais relevante, com parte em moeda estrangeira, cláusulas restritivas (covenants) e custos de transação; erro de classificação circulante × não circulante é comum.",
fr:"Médio", frJ:"Omissão de dívidas e descumprimento de covenants escondido.",
est:false,
conf:[
["IN","Todas as dívidas estão registradas (confirmações, atas de captação)."],
["MEN","Custo amortizado pela taxa efetiva, com custos de transação deduzidos (CPC 08); variação cambial pela taxa de fechamento."],
["CL","Parcelas até 12 meses no circulante; dívida com covenant violado e sem waiver antes da data-base no circulante."],
["DO","Garantias e cláusulas restritivas identificadas e divulgadas."],
["AP","Divulgação de cronograma de vencimento, taxas, moedas e covenants (CPC 40)."]],
ess:["Relação de contratos com saldo, taxa, moeda, vencimentos e garantias","Confirmações dos credores e do agente fiduciário","Contratos e escrituras de emissão","Cálculo dos covenants na data-base","Memória de cálculo de juros e custo amortizado"],
comp:["Atas do conselho aprovando captações","Comprovantes de pagamentos posteriores à data-base","Waivers obtidos"],
testes:[
T("D","Confirmação com credores","Comprovar integridade e exatidão.","Confirmar saldo, taxas, garantias e covenants com todos os credores relevantes, incluindo o agente fiduciário.","Confirmações, relação de contratos","Saldo confirmado × saldo contábil","Saldos iguais ou diferença explicada por juros e câmbio.","Dívida não registrada ou garantia não divulgada.",["505","500"],["48"]),
T("D","Recálculo de juros e custo amortizado","Testar a mensuração.","Para os principais contratos, recalcular juros do período e saldo pelo custo amortizado.","Contratos, memória de cálculo","Juros recalculados × despesa registrada","Diferença dentro do tolerável.","Juros não provisionados, custo de transação na despesa de uma vez.",["500","520"],["48","08"]),
T("D","Teste de covenants e classificação","Verificar a classificação do passivo.","Recalcular os índices de covenant com os números da data-base e ler os contratos sobre consequências de violação; testar a segregação de curto e longo prazo pelo cronograma.","Contratos, cálculo dos covenants, cronograma","Índice calculado × limite contratual; vencimentos × classificação","Covenants cumpridos e classificação correta.","Covenant violado sem waiver e dívida no não circulante.",["500","570"],["26","51","40"]),
T("D","Busca de passivos não registrados","Testar a integridade.","Ler atas, revisar pagamentos e créditos bancários após a data-base e confrontar com a relação de dívidas.","Atas, extratos posteriores","Entradas de recursos × contratos registrados","Todas as captações registradas.","Captação sem registro.",["500","560"],["48"])],
inc:[
["Dívida confirmada pelo banco e não registrada","Integridade","Passivo subavaliado"],
["Covenant violado com dívida no longo prazo","Classificação","Liquidez distorcida; pode afetar a continuidade (NBC TA 570)"],
["Juros do período não provisionados","Competência","Resultado superavaliado"],
["Variação cambial calculada com taxa errada","Mensuração","Passivo e resultado distorcidos"]],
cond:["Saldos confirmados.","Juros e câmbio recalculados.","Covenants testados e classificação correta.","Divulgações de risco de liquidez adequadas."],
nbc:["315","330","500","505","520","560","570"], cpc:["48","40","08","02","20","51"]});

E({k:"fornecedores", nome:"Fornecedores", grupo:"passivo",
nat:"Obrigações com fornecedores de bens e serviços pela compra a prazo, no país e no exterior.",
af:["IN","EXA","CO","CL","DO"],
ri:"Médio", riJ:"O risco principal é a omissão de passivos (compras recebidas e não registradas) no fechamento.",
fr:"Médio", frJ:"Ocultar passivos melhora resultado e liquidez; fornecedores fictícios podem esconder desvios.",
conf:[
["IN","Todas as compras recebidas até a data-base estão registradas."],
["EXA","Saldos por fornecedor corretos e conciliados com os extratos dos fornecedores."],
["CO","Compras próximas da data-base no período correto."],
["CL","Parcelas acima de 12 meses no não circulante; operações de risco sacado avaliadas separadamente."],
["MEN","Ajuste a valor presente quando relevante (CPC 12)."]],
ess:["Relatório analítico de fornecedores na data-base, conciliado com o razão","Pagamentos realizados após a data-base (extratos e relatório de contas pagas)","Notas fiscais de entrada próximas da data-base","Confirmações ou extratos de fornecedores"],
comp:["Relatório de recebimentos de mercadorias sem nota","Contratos com fornecedores relevantes"],
testes:[
T("C","Três vias: pedido, recebimento e nota","Avaliar o controle de compras.","Para uma amostra de compras, verificar se pedido aprovado, recebimento e nota fiscal batem antes do pagamento.","Pedidos, recebimentos, notas","Quantidade e preço entre os três documentos","Documentos consistentes e aprovados.","Pagamento sem pedido ou recebimento.",["315","330"],[]),
T("D","Teste de passivos não registrados","Testar a integridade.","Selecionar pagamentos feitos após a data-base e notas recebidas depois, e verificar se a obrigação pertencia ao período e estava registrada.","Extratos posteriores, notas fiscais","Data do fato gerador × registro","Obrigações do período registradas.","Pagamento de compra do período não provisionada.",["500","560","530"],["00"]),
T("D","Confirmação ou extrato de fornecedores","Comprovar exatidão dos saldos.","Selecionar fornecedores (por volume de compras, não só por saldo) e confrontar o extrato ou a confirmação com o saldo.","Confirmações, analítico","Saldo do fornecedor × contábil","Diferenças explicadas por itens em trânsito.","Fornecedor com volume alto e saldo zero no razão.",["505","500"],["48"]),
T("A","Prazo médio de pagamento","Detectar variações anormais.","Calcular PMP = saldo ÷ compras × dias e comparar com períodos anteriores.","Saldos e compras","PMP atual × anterior","Variação explicada.","Queda abrupta sugerindo omissão.",["520"],[])],
inc:[
["Compra recebida antes da data-base sem registro","Integridade","Passivo e custos subavaliados"],
["Fornecedor sem cadastro completo e com pagamentos altos","Possível fornecedor fictício (fraude)","Desvio de recursos"],
["Saldo devedor de fornecedor","Classificação","Deveria estar no ativo (adiantamento)"]],
cond:["Teste de passivos não registrados sem exceções relevantes.","Saldos conciliados com fornecedores selecionados."],
nbc:["240","315","330","500","505","520","530","560"], cpc:["48","12","00"]});

E({k:"risco_sacado", nome:"Fornecedor risco sacado (inclusive florestal)", grupo:"passivo",
nat:"Obrigações com fornecedores cujos títulos foram antecipados por bancos em convênio com a entidade (acordos de financiamento de fornecedores), podendo ter prazos estendidos.",
af:["CL","IN","DO","AP","MEN"],
ri:"Alto", riJ:"A natureza pode se aproximar de dívida bancária: classificação, apresentação na DFC e divulgação exigem julgamento (CPC 03 e CPC 40, alterações de acordos de financiamento de fornecedores).",
fr:"Médio", frJ:"Classificar como fornecedor uma operação que é financiamento melhora indicadores de endividamento.",
est:true,
conf:[
["CL","Avaliar se os termos (prazo estendido, juros, garantias) mantêm a natureza de fornecedor ou indicam empréstimo."],
["IN","Todos os títulos antecipados constam do relatório do banco."],
["AP","Divulgação dos termos do acordo, valores e faixas de vencimento; fluxos na DFC conforme a natureza."],
["CL","Parcelas acima de 12 meses no não circulante (ex.: risco sacado florestal de longo prazo)."]],
ess:["Contratos de convênio com os bancos","Relatório dos bancos com títulos antecipados na data-base","Confirmações bancárias","Comparação de prazos com os prazos normais de fornecedores"],
comp:["Política de pagamentos","Memória da classificação na DFC"],
testes:[
T("D","Análise da natureza da operação","Concluir sobre a classificação.","Ler o convênio e comparar prazo, encargos e garantias com os títulos comuns; documentar a conclusão.","Convênios, analítico de fornecedores","Termos do risco sacado × termos normais","Termos semelhantes aos de fornecedores.","Prazos muito estendidos, juros pagos pela entidade, garantias: indica dívida.",["500","540"],["48","03","40"]),
T("D","Confirmação com os bancos","Comprovar saldo e integridade.","Confirmar o saldo antecipado com cada banco convenente.","Confirmações","Saldo bancário × contábil","Igualdade.","Diferença relevante.",["505"],["48"]),
T("D","Divulgação","Testar a aderência às exigências de divulgação.","Verificar se a nota descreve termos, valores, faixas de prazo e efeitos na DFC.","Notas explicativas","Nota × exigências","Divulgação completa.","Ausência de informações sobre o acordo.",["700"],["03","40"])],
inc:[
["Risco sacado com características de financiamento classificado como fornecedor","Classificação","Endividamento subavaliado"],
["Falta de divulgação do acordo","Apresentação","Usuário não percebe o risco de liquidez"]],
cond:["Natureza concluída e documentada.","Saldo confirmado.","Divulgação completa."],
nbc:["500","505","540","700"], cpc:["48","03","40"]});

E({k:"obrig_fiscais", nome:"Obrigações fiscais", grupo:"passivo",
nat:"Tributos a recolher (ICMS, PIS, COFINS, IPI, ISS, retenções na fonte, parcelamentos) apurados no período e ainda não pagos.",
af:["IN","EXA","CO","CL"],
ri:"Médio", riJ:"Apurações complexas em várias unidades e regimes; risco de omissão e de passivos com multa.",
fr:"Baixo", frJ:"Mais erro do que fraude, mas omissões geram passivos com multa e juros.",
conf:[
["IN","Todos os tributos apurados estão registrados."],
["EXA","Saldos batem com as apurações e as guias pagas no mês seguinte."],
["CL","Parcelamentos separados em circulante e não circulante."],
["CO","Tributos do período registrados no período."]],
ess:["Apurações fiscais do mês da data-base","Guias pagas após a data-base","SPED Fiscal, EFD-Contribuições e DCTF","Extratos de parcelamentos"],
comp:["Relatório de situação fiscal (e-CAC)","Certidões negativas"],
testes:[
T("D","Conciliação com apurações e guias","Comprovar integridade e exatidão.","Comparar o saldo de cada tributo com a apuração e com a guia paga no mês seguinte.","Apurações, guias, razão","Saldo × apuração × guia","Valores iguais.","Tributo sem apuração ou guia com valor diferente.",["500"],["25"]),
T("D","Situação fiscal","Identificar débitos não registrados.","Obter o relatório de situação fiscal e certidões e comparar com os saldos.","Relatório e-CAC, certidões","Débitos em aberto × saldos","Sem débito não registrado.","Débito em aberto sem registro.",["250","500"],["25"])],
inc:[
["Débito no relatório fiscal sem registro","Integridade","Passivo e despesas subavaliados"],
["Parcelamento todo no circulante","Classificação","Liquidez distorcida"]],
cond:["Saldos conciliados com apurações e guias e situação fiscal sem pendências não registradas."],
nbc:["250","500"], cpc:["25","ICPC 22"]});

E({k:"salarios", nome:"Salários e encargos sociais", grupo:"passivo",
nat:"Salários, férias, 13º, participação nos lucros, INSS, FGTS e demais encargos a pagar.",
af:["IN","EXA","CO","COMP"],
ri:"Médio", riJ:"Grande volume de transações e provisões (férias, 13º, PLR) calculadas por estimativa.",
fr:"Médio", frJ:"Funcionários fantasmas e pagamentos indevidos na folha.",
est:true,
conf:[
["IN","Provisões de férias, 13º e PLR completas, com encargos."],
["EXA","Saldos batem com a folha de pagamento e o eSocial."],
["COMP","Despesas no mês de competência."],
["EX","Empregados existem (cadastro, eSocial)."]],
ess:["Resumo da folha do mês da data-base","Memória das provisões de férias, 13º e PLR","Guias de INSS (DCTFWeb) e FGTS pagas no mês seguinte","Relatórios do eSocial"],
comp:["Acordo coletivo e programa de PLR","Relatório de admissões e demissões"],
testes:[
T("C","Aprovação de alterações na folha","Avaliar o controle sobre admissões, demissões e salários.","Para uma amostra de alterações, verificar autorização do RH e do gestor.","Fichas de alteração, aprovações","Alteração × aprovação","Alterações aprovadas.","Alteração salarial sem aprovação.",["315","330"],["33"]),
T("D","Conciliação com folha e guias","Comprovar exatidão.","Comparar saldos com o resumo da folha e as guias pagas.","Resumo da folha, guias","Saldo × folha × guia","Valores iguais.","Diferença sem explicação.",["500"],["33"]),
T("D","Recálculo das provisões","Testar estimativas.","Recalcular férias (saldo de dias × salário + 1/3 + encargos), 13º proporcional e PLR conforme o programa e as metas.","Memórias de cálculo, programa de PLR","Provisão recalculada × registrada","Diferença dentro do tolerável.","PLR sem provisão apesar de metas atingidas.",["540"],["33"]),
T("A","Custo médio por empregado","Detectar anomalias.","Calcular custo da folha ÷ número médio de empregados e comparar entre meses.","Folha, quadro de pessoal","Custo médio × período anterior","Variação explicada por dissídio.","Variação sem explicação.",["520"],[])],
inc:[
["Provisão de PLR não constituída","Integridade","Passivo e despesa subavaliados"],
["Empregado sem registro no eSocial","Existência / leis","Fraude ou passivo trabalhista"]],
cond:["Saldos conciliados com folha e guias; provisões recalculadas."],
nbc:["240","315","330","500","520","540"], cpc:["33"]});

E({k:"ir_corrente", nome:"Provisão para IR e CS correntes", grupo:"passivo",
nat:"IRPJ e CSLL devidos sobre o lucro tributável do período, deduzidos das antecipações.",
af:["EXA","IN","MEN","CL"],
ri:"Médio", riJ:"Cálculo envolve adições e exclusões ao lucro, compensação de prejuízos, incentivos e tratamentos fiscais incertos.",
fr:"Baixo", frJ:"Risco maior de erro de cálculo e de interpretação.",
est:true,
conf:[
["EXA","Lucro real apurado corretamente (adições, exclusões, compensações)."],
["MEN","Tratamentos incertos avaliados pela ICPC 22."],
["CL","Compensação com antecipações; saldo credor de IR/CS no ativo."]],
ess:["Cálculo do IR/CS do período (e-Lalur/e-Lacs)","Comprovantes de antecipações e estimativas","Reconciliação da taxa efetiva"],
comp:["Pareceres sobre posições fiscais","ECF do exercício anterior"],
testes:[
T("D","Recálculo do imposto corrente","Comprovar exatidão.","Partir do lucro antes do IR, testar adições e exclusões relevantes com documentos e recalcular.","Cálculo, documentos das adições e exclusões","Imposto recalculado × provisão","Diferença dentro do tolerável.","Exclusão sem base legal.",["500","250"],["32"]),
T("D","Tratamentos incertos","Avaliar ICPC 22.","Identificar posições fiscais incertas e avaliar a probabilidade de aceitação pela autoridade.","Pareceres, autos de infração","Posição × probabilidade de aceitação","Posição suportada.","Posição agressiva sem provisão.",["540","250"],["ICPC 22"])],
inc:[
["Exclusão sem base legal","Leis e regulamentos","Passivo subavaliado e multa"],
["Antecipações não compensadas","Apresentação","Ativo e passivo inflados"]],
cond:["Imposto recalculado e posições incertas avaliadas."],
nbc:["250","500","540"], cpc:["32","ICPC 22"]});

E({k:"dividendos", nome:"Dividendos e JCP a pagar", grupo:"passivo",
nat:"Dividendos e juros sobre capital próprio declarados e ainda não pagos aos acionistas.",
af:["EX","EXA","CO","AP"],
ri:"Baixo", riJ:"Valores decorrem de deliberações formais; risco de registrar como passivo dividendo apenas proposto acima do mínimo obrigatório.",
fr:"Baixo", frJ:"Baixo risco de fraude.",
conf:[
["EX","Cada valor tem deliberação (ata do conselho ou assembleia)."],
["EXA","Cálculo do dividendo mínimo obrigatório pelo estatuto; JCP calculado nos limites da Lei 9.249/1995 com IRRF."],
["AP","Dividendo acima do mínimo só vira passivo quando aprovado; antes fica em PL (ICPC 08)."]],
ess:["Atas de deliberação de dividendos e JCP","Cálculo do dividendo mínimo e do JCP","Comprovantes de pagamento após a data-base"],
comp:["Estatuto social","Avisos aos acionistas"],
testes:[
T("D","Inspeção das deliberações","Comprovar existência e valor.","Comparar o saldo com as atas e os avisos aos acionistas.","Atas, avisos","Valor declarado × passivo","Valores iguais.","Passivo sem deliberação.",["500"],["ICPC 08"]),
T("D","Recálculo do JCP e do mínimo obrigatório","Testar exatidão.","Recalcular o JCP (TJLP × PL ajustado, limites legais) e o dividendo mínimo pelo estatuto.","Cálculos, estatuto","Valor recalculado × registrado","Diferença dentro do tolerável.","JCP acima do limite dedutível.",["500","250"],["Lei 6.404","Lei 9.249"])],
inc:[
["Dividendo proposto acima do mínimo registrado como passivo","Apresentação","PL subavaliado"],
["JCP acima do limite","Leis e regulamentos","Despesa indedutível"]],
cond:["Saldos conciliados com deliberações e cálculos."],
nbc:["250","500"], cpc:["ICPC 08","Lei 6.404","Lei 9.249"]});

E({k:"arrendamento", nome:"Passivo de arrendamento", grupo:"passivo",
nat:"Valor presente dos pagamentos futuros de arrendamentos (terras, imóveis, equipamentos), mensurado pela taxa implícita ou incremental (CPC 06).",
af:["IN","MEN","CL","AP"],
ri:"Médio", riJ:"Julgamento sobre prazo (opções de renovação) e taxa de desconto; remensurações por índice.",
fr:"Baixo", frJ:"Mais erro do que fraude.",
est:true,
conf:[
["IN","Todos os contratos com arrendamento reconhecidos."],
["MEN","Valor presente recalculável; juros apropriados; remensuração por reajuste."],
["CL","Parcelas de 12 meses no circulante."],
["AP","Nome da conta consistente entre circulante e não circulante (ex.: “passivo de arrendamentos” × “passivo de direito de uso”)."]],
ess:["Relação de contratos e cronograma de pagamentos","Memória de cálculo do valor presente","Contratos selecionados"],
comp:["Cálculo da taxa incremental"],
testes:[
T("D","Recálculo do passivo","Testar a mensuração.","Recalcular o valor presente dos pagamentos remanescentes de uma amostra com a taxa adotada.","Contratos, cronograma","Valor recalculado × contábil","Diferença dentro do tolerável.","Taxa ou prazo incoerentes.",["500","530","540"],["06"]),
T("A","Coerência com o direito de uso","Verificar consistência.","Comparar a evolução do passivo com a do ativo de direito de uso e com a despesa de juros e amortização.","Movimentações","Variações do passivo × ativo × resultado","Variações coerentes.","Ativo e passivo com movimentos desconexos.",["520"],["06"])],
inc:[
["Contrato de arrendamento fora do balanço","Integridade","Passivo subavaliado"],
["Nomenclatura diferente entre circulante e não circulante","Apresentação","Confusão na leitura e na conciliação"]],
cond:["Relação completa e cálculo recalculado."],
nbc:["500","520","530","540"], cpc:["06","48"]});

E({k:"scp", nome:"Outras contas a pagar — investidores SCPs", grupo:"passivo",
nat:"Obrigações com investidores de Sociedades em Conta de Participação em que a entidade é sócia ostensiva.",
af:["EX","MEN","CL","AP","DO"],
ri:"Médio", riJ:"Natureza contratual particular; avaliação se é passivo financeiro ou participação de não controladores.",
fr:"Baixo", frJ:"Risco ligado a partes relacionadas.",
conf:[
["DO","Contratos das SCPs vigentes e com cláusulas de remuneração e resgate claras."],
["CL","Classificação como passivo financeiro ou PL conforme o CPC 39/48."],
["MEN","Remuneração dos investidores apropriada no período."]],
ess:["Contratos das SCPs","Cálculo da remuneração dos sócios participantes","Razão contábil"],
comp:["Demonstrações das SCPs"],
testes:[
T("D","Análise contratual","Concluir sobre a classificação.","Ler os contratos e avaliar se há obrigação de entregar caixa (passivo) ou participação residual.","Contratos","Cláusulas × critérios do CPC 39","Classificação coerente.","Instrumento de PL classificado como passivo ou vice-versa.",["500"],["39","48"]),
T("D","Recálculo da obrigação","Testar mensuração.","Recalcular a parte dos investidores no resultado e no saldo.","Demonstrações das SCPs, contratos","Valor recalculado × contábil","Diferença dentro do tolerável.","Remuneração não apropriada.",["500"],["48"])],
inc:[
["Classificação inadequada do instrumento","Classificação","PL e passivo distorcidos"]],
cond:["Natureza concluída e saldo recalculado."],
nbc:["500","550"], cpc:["39","48","36"]});

E({k:"provisoes", nome:"Provisões fiscais, previdenciárias, trabalhistas e cíveis", grupo:"passivo",
nat:"Obrigações de prazo ou valor incertos decorrentes de processos judiciais e administrativos, reconhecidas quando a saída de recursos é provável e mensurável (CPC 25).",
af:["IN","MEN","AP","ADQ"],
ri:"Alto", riJ:"Estimativa dependente de avaliação jurídica; risco de omissão de processos e de classificação inadequada de probabilidade.",
fr:"Médio", frJ:"Gestão de resultados por subavaliação ou constituição excessiva de provisões.",
est:true,
conf:[
["IN","Todos os processos relevantes estão na relação, confirmados pelos advogados."],
["MEN","Probabilidade (provável, possível, remota) e valor estimados com base técnica."],
["AP","Passivos contingentes (possíveis) divulgados; prováveis provisionados."],
["ADQ","Valor provisionado suficiente frente ao histórico de perdas."]],
ess:["Relação de processos com probabilidade e valores","Cartas de circularização dos advogados internos e externos","Memória de cálculo das provisões","Razão contábil"],
comp:["Atas de diretoria sobre litígios","Histórico de pagamentos de condenações","Autos de infração recebidos"],
testes:[
T("D","Circularização de advogados","Obter evidência sobre integridade e avaliação.","Enviar cartas a todos os escritórios que atuam para a entidade solicitando lista de processos, probabilidade e valores (NBC TA 501).","Cartas dos advogados, relação de processos","Processos informados × relação × provisão","Relações idênticas e provisões coerentes com a probabilidade.","Processo informado pelo advogado e ausente da relação.",["501","505"],["25"]),
T("D","Teste da estimativa","Avaliar mensuração.","Comparar provisões com pagamentos efetivos de processos encerrados (retrospectiva) e com a avaliação jurídica.","Histórico de pagamentos, pareceres","Valor provisionado × pago no encerramento","Diferenças pequenas e sem viés.","Pagamentos sistematicamente maiores que as provisões.",["540"],["25"]),
T("D","Busca de litígios não registrados","Testar integridade.","Revisar despesas jurídicas, atas e correspondências com autoridades.","Razão de honorários, atas","Escritórios pagos × escritórios circularizados","Todos os escritórios circularizados.","Escritório pago e não circularizado.",["501","500"],["25"])],
inc:[
["Processo provável sem provisão","Integridade","Passivo e despesa subavaliados"],
["Probabilidade reclassificada sem fato novo","Viés na estimativa","Gestão de resultado"],
["Contingência possível não divulgada","Apresentação","Divulgação incompleta"]],
cond:["Respostas de todos os advogados obtidas e conciliadas.","Estimativas sem viés.","Divulgação de passivos contingentes adequada."],
nbc:["315","330","500","501","505","540","560","580"], cpc:["25"]});

E({k:"atuarial", nome:"Provisão do passivo atuarial", grupo:"passivo",
nat:"Obrigações de benefícios pós-emprego (planos de saúde, aposentadoria de benefício definido) calculadas por atuário (CPC 33).",
af:["MEN","IN","AP"],
ri:"Alto", riJ:"Estimativa dependente de premissas atuariais (taxa de desconto, inflação médica, mortalidade) e de dados cadastrais completos.",
fr:"Baixo", frJ:"Risco maior de erro de premissa.",
est:true,
conf:[
["MEN","Premissas atuariais razoáveis e consistentes com o mercado na data-base."],
["IN","Base cadastral de participantes completa e exata."],
["AP","Ganhos e perdas atuariais em outros resultados abrangentes; divulgação de sensibilidade."]],
ess:["Laudo atuarial na data-base","Base cadastral enviada ao atuário","Premissas e justificativas"],
comp:["Regulamento do plano","Relatório do atuário do ano anterior"],
testes:[
T("D","Avaliação do atuário e premissas","Testar a estimativa.","Avaliar competência e objetividade do atuário e comparar premissas com curvas e tábuas de mercado; usar especialista do auditor se necessário.","Laudo, premissas","Premissas × fontes independentes","Premissas dentro de faixa razoável.","Taxa de desconto fora de mercado.",["500","540","620"],["33"]),
T("D","Teste da base cadastral","Garantir dados completos.","Confrontar uma amostra da base cadastral com a folha e o cadastro do RH.","Base cadastral, folha","Participante × cadastro","Dados iguais.","Participantes omitidos.",["500","530"],["33"])],
inc:[
["Base cadastral incompleta","Integridade","Passivo subavaliado"],
["Taxa de desconto inadequada","Mensuração","Passivo distorcido"]],
cond:["Premissas desafiadas e base cadastral testada."],
nbc:["500","530","540","620"], cpc:["33"]});

E({k:"outros_passivos", nome:"Outros passivos / outras contas a pagar", grupo:"passivo",
nat:"Conta residual com adiantamentos de clientes, contas a pagar diversas, obrigações com partes relacionadas e outros valores.",
af:["IN","CL","EXA","AP"],
ri:"Médio", riJ:"Conta residual pode concentrar itens sem análise; risco de omissão.",
fr:"Médio", frJ:"Contas genéricas podem esconder passivos ou receitas diferidas indevidas.",
conf:[
["IN","Composição analítica completa."],
["CL","Itens relevantes classificados nas contas adequadas (ex.: adiantamentos de clientes = passivo de contrato, CPC 47)."],
["EXA","Itens relevantes suportados por documentos."]],
ess:["Composição analítica do saldo","Documentos dos itens relevantes","Razão contábil"],
comp:["Contratos com clientes que pagam antecipado"],
testes:[
T("D","Abertura da composição","Entender o saldo.","Obter composição, conciliar com o razão e testar itens relevantes.","Composição, documentos","Soma × razão; item × documento","Conciliado e suportado.","Itens sem documento.",["500","530"],["00"]),
T("D","Busca de passivos não registrados","Testar integridade.","Revisar pagamentos após a data-base de natureza diversa.","Extratos posteriores","Fato gerador × registro","Obrigações registradas.","Pagamento de obrigação do período sem provisão.",["500","560"],["00"])],
inc:[
["Saldo sem composição","Exatidão","Passivo sem suporte"],
["Adiantamento de cliente já entregue não baixado","Corte","Receita subavaliada"]],
cond:["Composição conciliada e itens relevantes testados."],
nbc:["500","530","560"], cpc:["00","47"]});

/* ===================== PATRIMÔNIO LÍQUIDO ===================== */
E({k:"capital", nome:"Capital social realizado", grupo:"pl",
nat:"Recursos aportados pelos acionistas, conforme estatuto e deliberações de aumento de capital.",
af:["EX","EXA","AP","DO"],
ri:"Baixo", riJ:"Movimentações raras e documentadas por atos societários.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[
["EXA","Saldo igual ao capital do estatuto e às atas de aumento."],
["AP","Quantidade e espécie de ações divulgadas; capital integralizado × subscrito."]],
ess:["Estatuto social consolidado","Atas de assembleias com aumento de capital","Registro na Junta Comercial","Relatório do escriturador (posição acionária)"],
comp:["Comprovantes de integralização"],
testes:[
T("D","Conciliação com estatuto e atas","Comprovar exatidão.","Comparar o saldo com o capital previsto no estatuto e com aumentos do período.","Estatuto, atas, registro","Capital contábil × estatuto","Valores iguais.","Aumento registrado sem ata ou sem integralização.",["500"],["Lei 6.404"])],
inc:[["Aumento de capital sem registro na Junta","Apresentação","Capital apresentado sem suporte legal"]],
cond:["Capital conciliado com documentos societários."],
nbc:["500","250"], cpc:["Lei 6.404","26","51"]});

E({k:"reservas_capital", nome:"Reservas de capital e de reavaliação", grupo:"pl",
nat:"Reservas formadas por ágio na emissão de ações, opções outorgadas, alienação de bônus e saldos remanescentes de reavaliação, conforme a Lei 6.404/1976.",
af:["EXA","AP","CL"],
ri:"Médio", riJ:"Saldo negativo é atípico e exige entender a composição (ex.: custos de emissão, transações de capital).",
fr:"Baixo", frJ:"Baixo risco.",
conf:[
["EXA","Movimentação suportada por atos societários e cálculos."],
["CL","Natureza de cada componente adequada a reserva de capital; saldos de reavaliação realizados conforme a depreciação ou baixa dos bens."],
["AP","Saldo negativo explicado e divulgado."]],
ess:["Composição da conta por natureza","Atas e cálculos das movimentações","Razão contábil"],
comp:["Plano de opções de ações e cálculo da despesa"],
testes:[
T("D","Análise da composição e do sinal","Entender a natureza do saldo.","Abrir a composição; para saldo negativo, identificar o componente e a base normativa.","Composição, atas","Componentes × natureza permitida","Componentes adequados.","Componente que deveria transitar pelo resultado.",["500"],["Lei 6.404","26"])],
inc:[["Saldo negativo sem explicação","Classificação","PL distorcido"]],
cond:["Composição explicada e suportada."],
nbc:["500"], cpc:["Lei 6.404","26","51"]});

E({k:"transacoes_capital", nome:"Ágio em transações de capital em controladas", grupo:"pl",
nat:"Diferença entre o valor pago (ou recebido) e o valor contábil em compras ou vendas de participação em controladas sem perda de controle, registrada no PL (CPC 36).",
af:["EXA","CL","IN"],
ri:"Baixo", riJ:"Saldo zero; risco ligado a operações com não controladores no período.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[
["IN","Saldo zero: confirmar que não houve compra/venda de participação sem perda de controle."],
["CL","Quando houver, registro no PL e não no resultado."]],
ess:["Atas e contratos de compra e venda de participações","Razão contábil"],
comp:["Movimentação de não controladores"],
testes:[
T("D","Leitura de atas e contratos","Confirmar integridade.","Revisar atas e a movimentação de não controladores buscando transações de capital.","Atas, movimentação do PL","Transações × registro","Nenhuma transação omitida.","Transação registrada no resultado.",["500"],["36"])],
inc:[["Transação com não controladores registrada no resultado","Classificação","Resultado distorcido"]],
cond:["Ausência ou correto registro de transações de capital confirmado."],
nbc:["500"], cpc:["36"]});

E({k:"reservas_lucros", nome:"Reservas de lucros", grupo:"pl",
nat:"Lucros retidos em reservas legal, estatutárias, de incentivos fiscais, de retenção e de lucros a realizar, conforme estatuto e assembleia.",
af:["EXA","AP","CL"],
ri:"Baixo", riJ:"Movimentações decorrem de destinações aprovadas; risco de limites legais (ex.: reserva legal, saldo das reservas × capital).",
fr:"Baixo", frJ:"Baixo risco.",
conf:[
["EXA","Destinações conforme a assembleia e o estatuto."],
["AP","Limites legais observados; reserva de incentivos fiscais constituída quando exigida para manter o benefício."]],
ess:["Atas da assembleia geral ordinária","Estatuto social","Cálculo das destinações","Razão contábil"],
comp:["Documentação de incentivos fiscais (subvenções)"],
testes:[
T("D","Conciliação das destinações","Comprovar exatidão.","Recalcular a reserva legal e as destinações e conciliar com a ata.","Ata, cálculos","Destinação aprovada × registrada","Valores iguais.","Destinação sem aprovação.",["500"],["Lei 6.404"]),
T("D","Limites legais","Testar aderência à lei.","Verificar o saldo total das reservas frente ao capital e a reserva legal frente ao limite.","Saldos, estatuto","Saldo × limite","Dentro dos limites.","Excesso que exigiria capitalização ou distribuição.",["250"],["Lei 6.404"])],
inc:[["Excesso de reservas sobre o capital","Leis e regulamentos","Deliberação exigida pela lei não tomada"]],
cond:["Destinações conciliadas e limites legais observados."],
nbc:["250","500"], cpc:["Lei 6.404"]});

E({k:"aap", nome:"Ajustes de avaliação patrimonial", grupo:"pl",
nat:"Contrapartida de ganhos e perdas reconhecidos em outros resultados abrangentes: custo atribuído de terras (ICPC 10), hedge de fluxo de caixa, ganhos/perdas atuariais, conversão de investidas no exterior.",
af:["EXA","CL","AP"],
ri:"Médio", riJ:"Componentes dependem de outras contas complexas (derivativos, atuarial) e exigem reclassificação para o resultado na realização.",
fr:"Baixo", frJ:"Risco de reclassificações indevidas para o resultado.",
est:true,
conf:[
["EXA","Movimentação conciliada com as contas de origem (hedge, atuarial, custo atribuído, conversão)."],
["CL","Realizações reclassificadas para o resultado ou para lucros acumulados conforme a norma de cada componente."],
["AP","Tributos diferidos sobre os componentes registrados."]],
ess:["Movimentação por componente","Cálculos de realização do custo atribuído e do hedge","Laudo atuarial (componente atuarial)"],
comp:["Demonstração do resultado abrangente"],
testes:[
T("D","Conciliação por componente","Testar exatidão e classificação.","Conciliar cada componente com a conta de origem e verificar reclassificações e tributos diferidos.","Movimentação, contas de origem","Movimento do PL × origem","Conciliado.","Realização não reclassificada.",["500"],["48","33","ICPC 10","02"])],
inc:[["Hedge realizado mantido no PL","Classificação","Resultado distorcido"]],
cond:["Componentes conciliados com as origens."],
nbc:["500","540"], cpc:["48","33","ICPC 10","02","32"]});

E({k:"acumulados", nome:"Resultados (lucros/prejuízos) acumulados", grupo:"pl",
nat:"Conta transitória que recebe o resultado do exercício e distribui às reservas e dividendos; em S.A. não deve ter saldo positivo no encerramento do exercício.",
af:["EXA","AP"],
ri:"Baixo", riJ:"Saldo zero consistente com a lei; risco ligado a ajustes de exercícios anteriores.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[
["EXA","Saldo coerente com a destinação do resultado."],
["AP","Ajustes de exercícios anteriores somente para erros e mudanças de política (com divulgação)."]],
ess:["Movimentação do PL","Atas de destinação"],
comp:["Documentação de ajustes retrospectivos"],
testes:[
T("D","Movimentação","Testar exatidão.","Conciliar com a DMPL e verificar ajustes diretos no PL.","DMPL, razão","Movimento × atos","Sem lançamentos sem suporte.","Ajuste direto no PL que deveria ir ao resultado.",["500"],["Lei 6.404","26"])],
inc:[["Lançamento direto no PL sem base","Classificação","Resultado distorcido"]],
cond:["Movimentação conciliada."],
nbc:["500"], cpc:["Lei 6.404"]});

E({k:"tesouraria", nome:"Ações em tesouraria", grupo:"pl",
nat:"Ações da própria companhia recompradas, apresentadas como redutoras do PL pelo custo de aquisição (CPC 39).",
af:["EX","EXA","AP"],
ri:"Baixo", riJ:"Operações aprovadas por programas de recompra e evidenciadas pelo escriturador.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[
["EX","Quantidade em tesouraria confirmada pelo escriturador."],
["EXA","Custo das recompras conforme notas de corretagem."],
["AP","Saldo redutor do PL; limites do programa de recompra observados."]],
ess:["Programa de recompra aprovado","Posição do escriturador","Notas de corretagem","Razão contábil"],
comp:["Comunicados ao mercado"],
testes:[
T("D","Confirmação e recálculo","Comprovar existência e exatidão.","Confirmar a quantidade com o escriturador e recalcular o custo com notas de corretagem.","Posição do escriturador, notas","Quantidade e custo × contábil","Iguais.","Diferença de quantidade.",["505","500"],["39"])],
inc:[["Recompra acima do limite aprovado","Leis e regulamentos","Descumprimento regulatório"]],
cond:["Quantidade confirmada e custo recalculado."],
nbc:["500","505","250"], cpc:["39"]});

E({k:"resultado_periodo", nome:"Resultado do período (no PL)", grupo:"pl",
nat:"Lucro ou prejuízo acumulado no exercício até a data-base, ainda não destinado.",
af:["EXA","AP"],
ri:"Médio", riJ:"Deve ser coerente com a DRE acumulada atribuível aos controladores, ajustada por destinações intermediárias (dividendos, JCP).",
fr:"Médio", frJ:"Diferenças com a DRE podem indicar lançamentos diretos no PL.",
conf:[
["EXA","Saldo = resultado acumulado do exercício atribuível aos controladores − destinações intermediárias."],
["AP","Saldo coerente com a DMPL."]],
ess:["DRE acumulada do exercício (não só do trimestre)","DMPL","Atas de JCP e dividendos intermediários"],
comp:["Razão contábil do PL"],
testes:[
T("A","Conciliação PL × DRE","Comprovar coerência.","Comparar o saldo com o lucro atribuível aos controladores da DRE acumulada do exercício, deduzindo JCP e dividendos intermediários.","DRE acumulada, DMPL, atas","Saldo do PL × DRE acumulada − destinações","Diferença zero.","Diferença sem explicação: lançamento direto no PL ou DRE incompleta.",["520","500"],["26","51"])],
inc:[["Resultado no PL diverge da DRE","Exatidão","PL ou resultado distorcidos"]],
cond:["Conciliação PL × DRE sem diferença não explicada."],
nbc:["500","520"], cpc:["26","51","Lei 6.404"]});

E({k:"nci", nome:"Participação de não controladores", grupo:"pl",
nat:"Parte do PL de controladas consolidadas que não pertence à controladora (CPC 36).",
af:["EXA","MEN","AP"],
ri:"Médio", riJ:"Calculada na consolidação; depende de percentuais, acordos e da alocação de resultados.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[
["EXA","Percentual de terceiros aplicado ao PL de cada controlada."],
["AP","Resultado atribuível aos não controladores coerente com a DRE."]],
ess:["Mapa de consolidação","Percentuais de participação por controlada","Demonstrações das controladas"],
comp:["Acordos de acionistas"],
testes:[
T("D","Recálculo na consolidação","Testar exatidão.","Recalcular o PL dos não controladores por controlada e conciliar com a DRE (lucro atribuível).","Mapa de consolidação","Valor recalculado × contábil","Diferença dentro do tolerável.","Percentual errado.",["500","600"],["36"])],
inc:[["Percentual desatualizado","Mensuração","PL e resultado mal atribuídos"]],
cond:["Recalculado e conciliado com a DRE."],
nbc:["500","600"], cpc:["36"]});
/* ===================== DRE ===================== */
E({k:"receita_mi", nome:"Receita líquida — mercado interno", grupo:"dre",
nat:"Receita de vendas de papéis, embalagens, celulose e madeira no Brasil, líquida de tributos sobre vendas, devoluções e descontos (CPC 47).",
af:["OC","IN","EXA","CO","CL"],
ri:"Alto", riJ:"Receita é presumidamente de risco de fraude (NBC TA 240); volume alto de transações, descontos comerciais e deduções tributárias.",
fr:"Alto", frJ:"Antecipação de receitas, vendas fictícias e acordos paralelos com clientes.",
conf:[
["OC","Vendas registradas correspondem a entregas reais."],
["CO","Receita reconhecida quando o controle é transferido ao cliente."],
["EXA","Deduções (ICMS, PIS, COFINS, IPI, devoluções, descontos) corretamente calculadas."],
["IN","Todas as notas emitidas foram registradas."]],
ess:["Relatório de faturamento por nota fiscal (XML/SPED)","Razão das contas de receita e deduções","Contratos e políticas comerciais (descontos, bonificações)","Comprovantes de entrega de amostra de vendas"],
comp:["Relatório de devoluções após a data-base","Tabelas de preço"],
testes:[
T("D","Conciliação do faturamento","Comprovar integridade e exatidão.","Conciliar o total das notas fiscais (SPED/XML) com a receita bruta e as deduções contábeis.","Faturamento, SPED, razão","Faturamento × receita contábil","Diferenças explicadas por itens de corte e ajustes.","Receita sem nota ou nota sem receita.",["500"],["47"]),
T("D","Teste de ocorrência","Comprovar que vendas existiram.","Selecionar vendas (aleatória ou MUS) e inspecionar pedido, nota, comprovante de entrega e recebimento.","Pedidos, notas, comprovantes de entrega, extratos","Cliente, valor e data entre documentos","Documentos consistentes e recebimento ocorrido.","Venda sem entrega ou sem recebimento.",["500","530"],["47"]),
T("D","Corte da receita","Testar o período de reconhecimento.","Testar vendas dos últimos e primeiros dias ao redor da data-base quanto à data de transferência de controle.","Notas, comprovantes de entrega","Data do controle × período contábil","Registro no período correto.","Receita antecipada.",["500","330"],["47"]),
T("A","Análise de receita por preço e volume","Avaliar razoabilidade.","Explicar a variação da receita por volume (toneladas) × preço médio e comparar com dados de mercado e períodos anteriores.","Relatórios de volume e preço","Receita esperada × registrada","Variação explicada.","Receita fora da expectativa.",["520"],[]),
T("D","Lançamentos manuais de receita","Responder ao risco de fraude.","Filtrar lançamentos manuais em contas de receita, especialmente no fechamento, e inspecionar o suporte (NBC TA 240).","Diário contábil","Lançamento × suporte e aprovação","Lançamentos suportados.","Lançamento manual sem suporte no fechamento.",["240","500"],[])],
inc:[
["Receita reconhecida antes da entrega","Corte","Receita e lucro superavaliados"],
["Descontos comerciais não deduzidos","Exatidão","Receita líquida superavaliada"],
["Lançamento manual de receita sem suporte","Fraude","Distorção relevante intencional"]],
cond:["Faturamento conciliado.","Ocorrência e corte testados.","Lançamentos manuais avaliados."],
nbc:["240","315","330","500","520","530"], cpc:["47","51"]});

E({k:"receita_me", nome:"Receita líquida — mercado externo", grupo:"dre",
nat:"Receita de exportações, em moeda estrangeira, convertida pela taxa da data da transação, com reconhecimento conforme o incoterm.",
af:["OC","CO","EXA","MEN","CL"],
ri:"Alto", riJ:"Risco de receita somado a câmbio, incoterms (FOB, CIF, CFR) e documentação de exportação; resultado de hedge de receita pode afetar a classificação sob CPC 51.",
fr:"Alto", frJ:"Antecipação de receitas no corte do embarque.",
conf:[
["CO","Reconhecimento no momento da transferência de controle segundo o incoterm."],
["MEN","Conversão pela taxa da data da transação (CPC 02)."],
["OC","Exportações comprovadas por registro de exportação e conhecimento de embarque."],
["CL","Efeito de hedge designado sobre receita apresentado conforme política e CPC 51."]],
ess:["Relatório de exportações (DU-E) e conhecimentos de embarque","Faturas comerciais (invoices)","Razão das receitas de exportação","Taxas de câmbio utilizadas"],
comp:["Contratos de câmbio","Política de hedge de receita"],
testes:[
T("D","Ocorrência e corte das exportações","Comprovar ocorrência e período.","Selecionar exportações e verificar DU-E, conhecimento de embarque e incoterm; para embarques próximos da data-base, confrontar data de transferência de controle.","DU-E, B/L, invoices","Data do embarque/incoterm × registro","Registro no período correto.","Receita CIF reconhecida antes do embarque.",["500","530"],["47"]),
T("D","Conversão cambial","Testar mensuração.","Recalcular a conversão de uma amostra com a taxa da data da transação.","Invoices, taxas Bacen","Valor convertido × registrado","Diferença irrelevante.","Taxa errada sistemática.",["500"],["02"]),
T("A","Volume × preço em dólar","Avaliar razoabilidade.","Explicar a receita pela tonelagem exportada, preço médio em dólar e câmbio médio.","Relatórios de volume","Receita esperada × registrada","Variação explicada.","Receita fora da expectativa.",["520"],[])],
inc:[
["Exportação reconhecida antes do embarque","Corte","Receita antecipada"],
["Taxa de câmbio incorreta","Mensuração","Receita distorcida"]],
cond:["Ocorrência, corte e conversão testados."],
nbc:["240","500","520","530"], cpc:["47","02","51"]});

E({k:"vj_bio", nome:"Variação do valor justo dos ativos biológicos", grupo:"dre",
nat:"Ganho ou perda pela remensuração das florestas ao valor justo menos despesa de venda no período (CPC 29). Item não caixa, excluído do EBITDA.",
af:["OC","MEN","CL","AP"],
ri:"Crítico", riJ:"Resultado de estimativa de nível 3, de alta sensibilidade às premissas.",
fr:"Médio", frJ:"Premissas enviesadas afetam diretamente o lucro.",
est:true,
conf:[
["MEN","Valor igual à variação calculada no modelo do ativo biológico."],
["CL","Apresentado na categoria operacional."],
["AP","Efeito tributário diferido registrado."]],
ess:["Movimentação do ativo biológico","Laudo de valor justo","Razão contábil"],
comp:["Análise de sensibilidade"],
testes:[
T("D","Conciliação com o ativo biológico","Comprovar exatidão.","Conciliar o valor com a movimentação do ativo biológico (testada na conta do ativo).","Movimentação, razão","Variação no resultado × movimentação","Iguais.","Diferença não explicada.",["500"],["29"]),
T("A","Decomposição da variação","Avaliar razoabilidade.","Separar efeito preço, volume, custo e taxa de desconto.","Modelo de valor justo","Efeitos × premissas alteradas","Variação explicada.","Ganho sem mudança de premissa.",["520","540"],["29","46"])],
inc:[["Ganho sem suporte de premissa","Mensuração","Lucro superavaliado"]],
cond:["Conciliado e explicado; premissas testadas na conta do ativo."],
nbc:["500","520","540","620"], cpc:["29","46","32"]});

E({k:"terras", nome:"Realização de custo atribuído do imobilizado — terras", grupo:"dre",
nat:"Baixa para o resultado do custo atribuído de terras (ICPC 10) quando as terras são vendidas.",
af:["OC","EXA","IN"],
ri:"Baixo", riJ:"Saldo zero no período; só ocorre em venda de terras.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[["IN","Saldo zero: confirmar que não houve venda de terras com custo atribuído no período."],["EXA","Quando houver, valor igual à parcela de custo atribuído das terras baixadas."]],
ess:["Movimentação de terras no imobilizado","Contratos de venda de terras"],
comp:["Laudo de custo atribuído"],
testes:[T("D","Confronto com baixas de terras","Testar integridade.","Verificar se houve baixa de terras no imobilizado e se o custo atribuído correspondente foi realizado.","Movimentação do imobilizado","Baixas de terras × realização","Coerente.","Venda sem realização.",["500"],["ICPC 10","27"])],
inc:[["Venda de terra sem realização do custo atribuído","Integridade","Resultado e PL distorcidos"]],
cond:["Coerência com baixas de terras confirmada."],
nbc:["500"], cpc:["ICPC 10","27"]});

E({k:"cpv", nome:"Custo dos produtos vendidos", grupo:"dre",
nat:"Custo dos produtos vendidos: matérias-primas, madeira (inclusive exaustão), químicos, energia, mão de obra, depreciação fabril e frete de produção.",
af:["OC","EXA","CO","CL","COMP"],
ri:"Alto", riJ:"Saldo relevante, ligado ao custeio dos estoques e à exaustão de ativos biológicos.",
fr:"Médio", frJ:"Manipulação de custo entre estoque e resultado.",
est:true,
conf:[
["EXA","CPV = estoque inicial + custos de produção − estoque final, coerente com o custeio."],
["CO","Custo reconhecido junto com a receita correspondente."],
["CL","Separação adequada entre custo, despesas com vendas e administrativas."],
["EXA","Exaustão calculada pelo volume colhido a valor justo."]],
ess:["Mapa de custos de produção","Movimentação de estoques","Cálculo da exaustão e da depreciação fabril","Razão das contas de custo"],
comp:["Relatórios de produção","Contratos de energia e insumos"],
testes:[
T("D","Conciliação do CPV com estoques","Comprovar exatidão.","Recompor o CPV pela movimentação de estoques e custos do período.","Movimentação de estoques, mapa de custos","CPV recomposto × registrado","Diferença irrelevante.","Diferença sem explicação.",["500"],["16"]),
T("D","Teste de custos de produção","Comprovar ocorrência.","Selecionar lançamentos de custo e inspecionar notas e contratos.","Notas, contratos","Documento × lançamento","Suportado.","Custo sem documento.",["500","530"],["16"]),
T("A","Margem bruta e custo por tonelada","Avaliar razoabilidade.","Comparar custo caixa por tonelada e margem bruta com períodos anteriores e com variação de preços de insumos.","Relatórios de produção","Custo esperado × registrado","Variação explicada.","Margem anormal.",["520"],[])],
inc:[["Custo do período mantido no estoque","Corte","Lucro superavaliado"],["Despesa administrativa no CPV","Classificação","Margem bruta distorcida"]],
cond:["CPV conciliado com estoques e custos testados."],
nbc:["500","520","530"], cpc:["16","29","27","51"]});

E({k:"desp_vendas", nome:"Despesas com vendas", grupo:"dre",
nat:"Fretes de venda, comissões, logística de exportação, marketing e perdas de crédito esperadas.",
af:["OC","COMP","CL","EXA","IN"],
ri:"Médio", riJ:"Volume alto de fretes e comissões; risco de competência no fechamento.",
fr:"Médio", frJ:"Pagamentos indevidos a terceiros (comissões).",
conf:[["OC","Despesas suportadas por documentos."],["COMP","Fretes e comissões das vendas do período reconhecidos no período."],["CL","Classificação por função coerente."]],
ess:["Razão das despesas com vendas","Notas fiscais e contratos de frete e comissão","Provisões de fim de período"],
comp:["Contratos com agentes comerciais"],
testes:[
T("D","Teste de documentos","Comprovar ocorrência.","Selecionar lançamentos e inspecionar notas e contratos.","Notas, contratos","Documento × lançamento","Suportado.","Despesa sem documento.",["500","530"],[]),
T("A","Despesa como % da receita","Avaliar razoabilidade.","Comparar fretes e comissões como percentual da receita com períodos anteriores.","DRE","% atual × anterior","Variação explicada.","Variação anormal.",["520"],[])],
inc:[["Frete do período não provisionado","Competência","Despesa subavaliada"]],
cond:["Ocorrência e competência testadas."],
nbc:["500","520","530"], cpc:["00","51"]});

E({k:"desp_ga", nome:"Despesas gerais e administrativas", grupo:"dre",
nat:"Salários administrativos, serviços de terceiros, sistemas, honorários e demais gastos de administração.",
af:["OC","COMP","CL","EXA"],
ri:"Médio", riJ:"Conta com despesas variadas; risco de despesas pessoais e de competência.",
fr:"Médio", frJ:"Despesas pessoais de administradores e pagamentos a partes relacionadas.",
conf:[["OC","Despesas da entidade, suportadas."],["COMP","Reconhecidas na competência."],["CL","Classificação por função coerente."]],
ess:["Razão das despesas administrativas","Notas fiscais e contratos de serviços"],
comp:["Política de reembolso de despesas","Contratos com partes relacionadas"],
testes:[
T("D","Teste de documentos","Comprovar ocorrência.","Selecionar lançamentos (MUS ou por risco) e inspecionar documento e aprovação.","Notas, aprovações","Documento × lançamento","Suportado e aprovado.","Despesa pessoal ou sem aprovação.",["500","530","550"],[]),
T("A","Análise mensal","Avaliar razoabilidade.","Comparar despesas mês a mês e com o orçamento.","Razão mensal, orçamento","Real × orçado","Variação explicada.","Pico sem explicação.",["520"],[])],
inc:[["Despesa de parte relacionada não divulgada","Apresentação","Divulgação incompleta"]],
cond:["Ocorrência e competência testadas."],
nbc:["500","520","530","550"], cpc:["00","51"]});

E({k:"outras_op", nome:"Outras receitas (despesas) operacionais", grupo:"dre",
nat:"Resultados de venda de ativos, provisões para litígios, créditos tributários extemporâneos e outros itens operacionais não recorrentes.",
af:["OC","CL","EXA","AP"],
ri:"Médio", riJ:"Conta heterogênea que pode concentrar itens não recorrentes e reclassificações.",
fr:"Médio", frJ:"Uso para ajustar resultado no fechamento.",
conf:[["OC","Cada item relevante tem suporte."],["CL","Itens classificados na categoria correta da DRE (CPC 51)."],["AP","Itens relevantes divulgados."]],
ess:["Composição da conta","Documentos dos itens relevantes"],
comp:["Contratos de venda de ativos"],
testes:[T("D","Abertura e teste da composição","Comprovar ocorrência e classificação.","Abrir a composição e testar itens relevantes.","Composição, documentos","Item × documento × categoria","Suportados e bem classificados.","Item sem suporte ou fora da categoria.",["500"],["51"])],
inc:[["Ganho não recorrente sem divulgação","Apresentação","Usuário interpreta lucro recorrente errado"]],
cond:["Composição aberta e itens relevantes testados."],
nbc:["500","240"], cpc:["51","25","27"]});

E({k:"equivalencia", nome:"Resultado de equivalência patrimonial", grupo:"dre",
nat:"Participação no lucro de coligadas e controladas em conjunto; sob o CPC 51 passa à categoria investimento, fora do resultado operacional.",
af:["OC","EXA","CL"],
ri:"Baixo", riJ:"Valor pequeno e ligado ao teste dos investimentos.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[["EXA","Valor igual ao recalculado no teste de investimentos."],["CL","Apresentado na categoria investimento (CPC 51)."]],
ess:["Cálculo da equivalência","Demonstrações das investidas"],
comp:[],
testes:[T("D","Conciliação com investimentos","Comprovar exatidão.","Conciliar com o recálculo feito na conta de investimentos.","Cálculo da equivalência","Resultado × recálculo","Iguais.","Diferença.",["500"],["18","51"])],
inc:[["Equivalência no resultado operacional","Classificação","Distorção de categoria sob CPC 51"]],
cond:["Conciliado e corretamente classificado."],
nbc:["500"], cpc:["18","51"]});

E({k:"rec_fin", nome:"Receitas de caixa, equivalentes e aplicações financeiras", grupo:"dre",
nat:"Rendimentos de caixa e aplicações; sob o CPC 51 ficam na categoria investimento. Outras receitas financeiras (juros de clientes, por exemplo) podem ter outra classificação.",
af:["OC","EXA","CL","CO"],
ri:"Médio", riJ:"A abertura por natureza é necessária para classificar corretamente nas categorias do CPC 51; a planilha indica que a abertura é uma estimativa a confirmar.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[["EXA","Rendimentos coerentes com saldos aplicados e taxas."],["CL","Somente rendimentos de caixa e aplicações na categoria investimento; demais receitas financeiras na categoria adequada."],["CO","Rendimentos apropriados por competência."]],
ess:["Razão das receitas financeiras com abertura por natureza","Extratos das aplicações"],
comp:["Política de classificação no CPC 51"],
testes:[
T("A","Expectativa de rendimento","Avaliar razoabilidade.","Saldo médio aplicado × taxa média (CDI) comparado ao registrado.","Saldos mensais, CDI","Esperado × registrado","Diferença tolerável.","Rendimento fora da expectativa.",["520"],["48"]),
T("D","Abertura por natureza","Testar classificação.","Obter a abertura e classificar cada natureza na categoria do CPC 51.","Razão analítico","Natureza × categoria","Classificação aderente.","Juros de clientes ou outras receitas misturados.",["500"],["51"])],
inc:[["Abertura estimada e não confirmada","Classificação","Distorção entre categorias da DRE"]],
cond:["Rendimentos razoáveis e classificação confirmada com abertura real."],
nbc:["500","520"], cpc:["48","51"]});

E({k:"var_cambial", nome:"Variações cambiais", grupo:"dre",
nat:"Ganhos e perdas cambiais sobre ativos e passivos em moeda estrangeira (caixa, clientes, fornecedores, empréstimos), classificados sob o CPC 51 conforme a natureza do item que os gerou.",
af:["EXA","MEN","CL"],
ri:"Alto", riJ:"Valores altos e voláteis; com CPC 51, a variação de clientes vai para operacional, a de caixa para investimento e a de empréstimos para financiamento.",
fr:"Baixo", frJ:"Mais erro do que fraude.",
est:false,
conf:[["MEN","Conversão dos saldos pela taxa de fechamento (CPC 02)."],["CL","Variação alocada à categoria do item de origem (CPC 51)."],["EXA","Valores conciliados com a exposição em moeda estrangeira."]],
ess:["Posição de ativos e passivos em moeda estrangeira","Taxas de fechamento","Razão das variações cambiais por origem"],
comp:["Política de classificação no CPC 51"],
testes:[
T("D","Recálculo por exposição","Testar mensuração.","Recalcular a variação: saldo em moeda × (taxa final − taxa inicial ou da transação) por grupo de exposição.","Posição em moeda, taxas Bacen","Variação recalculada × registrada","Diferença tolerável.","Taxa incorreta ou saldo omitido.",["500","520"],["02"]),
T("D","Classificação por categoria","Testar CPC 51.","Verificar se a variação de cada exposição está na categoria da DRE da sua origem.","Razão por origem","Origem × categoria","Aderente.","Variação de clientes na categoria investimento.",["500"],["51"])],
inc:[["Variação de clientes classificada como investimento","Classificação","Resultado operacional distorcido"]],
cond:["Variações recalculadas e classificadas conforme a origem."],
nbc:["500","520"], cpc:["02","48","51"]});

E({k:"juros", nome:"Despesas de juros sobre empréstimos, debêntures e arrendamentos", grupo:"dre",
nat:"Juros e encargos da dívida e dos arrendamentos, na categoria financiamento (CPC 51), líquidos dos juros capitalizados.",
af:["OC","EXA","COMP","CL","IN"],
ri:"Médio", riJ:"Recalculável com boa precisão; atenção aos juros capitalizados e a derivativos de proteção que podem ir para outra categoria.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[["EXA","Juros coerentes com saldo médio e taxas."],["COMP","Juros incorridos até a data-base provisionados."],["CL","Resultado de derivativos que protegem receita não incluído aqui sob CPC 51."]],
ess:["Memória de juros por contrato","Razão das despesas financeiras","Cálculo dos juros capitalizados"],
comp:["Contratos"],
testes:[
T("A","Expectativa de juros","Avaliar razoabilidade.","Saldo médio da dívida × taxa média efetiva comparado ao registrado, somando juros de arrendamento e deduzindo capitalizados.","Saldos, taxas","Esperado × registrado","Diferença tolerável.","Juros fora da expectativa.",["520"],["48","06","20"]),
T("D","Composição e classificação","Testar CPC 51.","Abrir a conta e identificar derivativos, comissões e outros encargos para classificar.","Razão analítico","Natureza × categoria","Aderente.","Derivativos de receita misturados.",["500"],["51"])],
inc:[["Derivativos de proteção de receita na categoria financiamento","Classificação","Resultado operacional distorcido"]],
cond:["Juros razoáveis e classificação testada."],
nbc:["500","520"], cpc:["48","06","20","51"]});

E({k:"ir_resultado", nome:"Imposto de renda e contribuição social (resultado)", grupo:"dre",
nat:"Despesa de IR/CS corrente e diferido do período.",
af:["EXA","MEN","AP"],
ri:"Alto", riJ:"Combina cálculo corrente, diferido e tratamentos incertos.",
fr:"Médio", frJ:"Taxa efetiva pode ser gerida por premissas do diferido.",
est:true,
conf:[["EXA","Despesa = corrente + variação do diferido no resultado."],["AP","Reconciliação da taxa efetiva divulgada."]],
ess:["Cálculo corrente e diferido","Reconciliação da taxa efetiva"],
comp:["Pareceres fiscais"],
testes:[T("A","Reconciliação da taxa efetiva","Avaliar razoabilidade.","Aplicar 34% ao resultado antes dos tributos e explicar a diferença para a despesa registrada.","DRE, reconciliação","Despesa esperada × registrada","Diferença explicada por itens permanentes.","Diferença sem explicação.",["520"],["32"])],
inc:[["Taxa efetiva sem explicação","Exatidão","Despesa e passivo distorcidos"]],
cond:["Taxa efetiva conciliada e componentes testados nas contas patrimoniais."],
nbc:["500","520","540"], cpc:["32","ICPC 22"]});

E({k:"descontinuadas", nome:"Resultado de operações descontinuadas", grupo:"dre",
nat:"Resultado de componentes vendidos ou classificados como mantidos para venda que representam linha de negócio ou área geográfica relevante (CPC 31).",
af:["CL","IN","AP"],
ri:"Baixo", riJ:"Saldo zero; risco de não identificar uma descontinuidade.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[["IN","Saldo zero: confirmar que não há operações que atendam ao critério."],["AP","Quando houver, apresentação em linha única e reapresentação comparativa."]],
ess:["Atas sobre venda ou encerramento de negócios"],
comp:[],
testes:[T("D","Leitura de atas","Testar integridade.","Ler atas e comunicados buscando venda ou encerramento de linhas de negócio.","Atas, comunicados","Decisões × apresentação","Nenhuma descontinuidade omitida.","Descontinuidade não apresentada.",["500"],["31"])],
inc:[["Venda de unidade relevante sem apresentação separada","Apresentação","Resultado recorrente distorcido"]],
cond:["Ausência de operações descontinuadas confirmada."],
nbc:["500"], cpc:["31"]});

E({k:"atribuicao", nome:"Lucro atribuível a controladores / não controladores", grupo:"dre",
nat:"Divisão do lucro líquido entre acionistas da controladora e participações de não controladores (CPC 36).",
af:["EXA","AP"],
ri:"Médio", riJ:"Depende dos percentuais e da alocação na consolidação.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[["EXA","Soma dos atribuíveis = lucro líquido."],["EXA","Parcela de não controladores coerente com o lucro das controladas e os percentuais."]],
ess:["Mapa de consolidação","Lucro por controlada"],
comp:[],
testes:[T("D","Recálculo da atribuição","Testar exatidão.","Recalcular a parcela de não controladores por controlada.","Mapa de consolidação","Recalculado × registrado","Iguais.","Percentual incorreto.",["500","600"],["36","41"])],
inc:[["Atribuição desproporcional sem explicação","Exatidão","Lucro por ação distorcido"]],
cond:["Atribuição recalculada."],
nbc:["500","600"], cpc:["36","41"]});

/* ===================== SUBTOTAIS E MPM ===================== */
E({k:"subtotal", nome:"Subtotal / total da demonstração", grupo:"geral",
nat:"Linha calculada pela soma de outras linhas (ex.: lucro bruto, resultado operacional, totais do balanço).",
af:["EXA","AP"],
ri:"Baixo", riJ:"Risco limitado a erro aritmético ou de estrutura; o app recalcula automaticamente.",
fr:"Baixo", frJ:"Baixo risco.",
conf:[["EXA","Subtotal = soma das linhas que o compõem."],["AP","Subtotais exigidos pela norma de apresentação vigente estão presentes."]],
ess:["Demonstrações contábeis"],
comp:[],
testes:[T("D","Recálculo do subtotal","Testar exatidão aritmética.","O aplicativo soma as linhas componentes e compara com o subtotal apresentado.","Demonstrações","Soma × subtotal","Diferença zero (arredondamento).","Diferença indica erro de estrutura ou linha omitida.",["500"],["51","26"])],
inc:[["Subtotal não fecha","Exatidão","Demonstração inconsistente"]],
cond:["Recálculo sem diferença."],
nbc:["500","700"], cpc:["51","26"]});

E({k:"mpm", nome:"Medida de desempenho da administração (EBITDA e similares)", grupo:"geral",
nat:"Medidas definidas pela administração (ex.: EBITDA) divulgadas em nota e conciliadas com um subtotal da DRE; não são subtotais obrigatórios.",
af:["EXA","AP"],
ri:"Médio", riJ:"Sob o CPC 51, a medida deve ser conciliada com o subtotal mais próximo, com efeito de IR e não controladores por ajuste.",
fr:"Médio", frJ:"Ajustes não recorrentes usados para melhorar a percepção do desempenho.",
conf:[["EXA","Conciliação aritmética com o subtotal da DRE."],["AP","Cada ajuste explicado, com efeito de IR e de não controladores."]],
ess:["Nota de MPM","Cálculo da conciliação"],
comp:["Comunicados de resultado"],
testes:[T("D","Recálculo da conciliação","Testar exatidão e divulgação.","Partir do subtotal e somar os ajustes; verificar a explicação de cada ajuste.","Nota, cálculo","Medida recalculada × divulgada","Iguais e ajustes explicados.","Ajuste sem explicação ou sem efeito tributário.",["500","700"],["51"])],
inc:[["Efeito de IR e não controladores por ajuste não divulgado","Apresentação","Divulgação incompleta (CPC 51)"]],
cond:["Conciliação recalculada e divulgação completa."],
nbc:["500","700"], cpc:["51"]});

/* ===================== GENÉRICOS (fallback) ===================== */
function generico(k, grupo, nome) {
  return E({k:k, nome:nome, grupo:grupo, generico:true,
  nat:"Conta sem programa específico na biblioteca. Relacione a conta a um programa existente ou cadastre procedimentos próprios.",
  af: grupo==="dre" ? ["OC","EXA","COMP","CL"] : grupo==="ativo" ? ["EX","DO","MEN","CL"] : grupo==="passivo" ? ["IN","EXA","CL","ADQ"] : ["EXA","AP"],
  ri:"Médio", riJ:"Risco atribuído por padrão até que o auditor avalie a natureza da conta.",
  fr:"Médio", frJ:"Não avaliado especificamente.",
  conf:[["EXA","Obter a composição analítica e entender a natureza da conta."]],
  ess:["Composição analítica do saldo","Razão contábil","Documentos de suporte dos itens relevantes"],
  comp:[],
  testes:[T("D","Abertura e teste da composição","Entender e suportar o saldo.","Obter composição, conciliar com o razão e testar itens relevantes.","Composição, documentos","Soma × razão; item × documento","Conciliado e suportado.","Itens sem documento.",["500","530"],["00"])],
  inc:[["Conta sem programa específico","Procedimento genérico","Revisar e personalizar antes de concluir"]],
  cond:["Programa personalizado pelo auditor antes da conclusão."],
  nbc:["315","330","500"], cpc:["00"]});
}
generico("g_ativo","ativo","Conta de ativo (programa genérico)");
generico("g_passivo","passivo","Conta de passivo (programa genérico)");
generico("g_pl","pl","Conta de patrimônio líquido (programa genérico)");
generico("g_dre","dre","Conta de resultado (programa genérico)");

/* Regras de associação conta → programa da biblioteca (ordem importa) */
var MAPA = [
 ["ativo", /caixa|equivalente/i, "caixa"],
 ["ativo", /t[ií]tulos e valores|aplica[çc][õo]es financeiras/i, "tvm"],
 ["ativo", /contas a receber|clientes|duplicatas/i, "clientes"],
 ["ativo", /estoque/i, "estoques"],
 ["ativo", /(impostos|tributos|contribui).*(recuperar|compensar)/i, "impostos_rec"],
 ["ativo", /mantidos para venda/i, "mantidos_venda"],
 ["ativo", /derivativ/i, "derivativos"],
 ["ativo", /diferid/i, "ir_diferido"],
 ["ativo", /dep[óo]sitos judiciais/i, "dep_judiciais"],
 ["ativo", /^investimentos?$|participa[çc][õo]es/i, "investimentos"],
 ["ativo", /imobilizado/i, "imobilizado"],
 ["ativo", /biol[óo]gic/i, "biologico"],
 ["ativo", /direito de uso/i, "direito_uso"],
 ["ativo", /intang/i, "intangivel"],
 ["ativo", /outr/i, "outros_ativos"],
 ["passivo", /empr[ée]stimo|financiamento|deb[êe]nture/i, "emprestimos"],
 ["passivo", /risco sacado/i, "risco_sacado"],
 ["passivo", /fornecedor/i, "fornecedores"],
 ["passivo", /provis[ãa]o para imposto de renda|correntes/i, "ir_corrente"],
 ["passivo", /diferid/i, "ir_diferido"],
 ["passivo", /obriga[çc][õo]es fiscais|tributos a recolher|impostos a recolher/i, "obrig_fiscais"],
 ["passivo", /sal[áa]rio|encargos sociais|folha/i, "salarios"],
 ["passivo", /derivativ/i, "derivativos"],
 ["passivo", /dividendo|jcp|capital pr[óo]prio/i, "dividendos"],
 ["passivo", /arrendamento|direito de uso/i, "arrendamento"],
 ["passivo", /atuarial|p[óo]s-emprego/i, "atuarial"],
 ["passivo", /provis[õo]es|conting/i, "provisoes"],
 ["passivo", /scp|investidores/i, "scp"],
 ["passivo", /outr/i, "outros_passivos"],
 ["pl", /capital social/i, "capital"],
 ["pl", /reservas? de capital|reavalia/i, "reservas_capital"],
 ["pl", /[áa]gio em transa|transa[çc][õo]es de capital/i, "transacoes_capital"],
 ["pl", /reservas? de lucro/i, "reservas_lucros"],
 ["pl", /ajustes? de avalia/i, "aap"],
 ["pl", /tesouraria/i, "tesouraria"],
 ["pl", /(resultados?|lucros?|preju[ií]zos?) acumulad/i, "acumulados"],
 ["pl", /resultado do per[ií]odo|lucro do per[ií]odo|resultado do exerc/i, "resultado_periodo"],
 ["pl", /n[ãa]o controlador/i, "nci"],
 ["dre", /mercado interno/i, "receita_mi"],
 ["dre", /mercado externo|exporta/i, "receita_me"],
 ["dre", /valor justo.*biol/i, "vj_bio"],
 ["dre", /custo atribu/i, "terras"],
 ["dre", /custo dos produtos|custo das mercadorias|^cpv|custo das vendas/i, "cpv"],
 ["dre", /despesas com vendas|despesas de vendas/i, "desp_vendas"],
 ["dre", /gerais e administrativas|administrativas/i, "desp_ga"],
 ["dre", /outras receitas|outras despesas|outras.*operacionais/i, "outras_op"],
 ["dre", /equival[êe]ncia/i, "equivalencia"],
 ["dre", /receitas de caixa|receitas financeiras|rendimentos/i, "rec_fin"],
 ["dre", /varia[çc][õo]es cambiais|varia[çc][ãa]o cambial/i, "var_cambial"],
 ["dre", /juros|despesas financeiras/i, "juros"],
 ["dre", /imposto de renda|contribui[çc][ãa]o social/i, "ir_resultado"],
 ["dre", /descontinuad/i, "descontinuadas"],
 ["dre", /atribu[ií]vel/i, "atribuicao"],
 ["dre", /receita/i, "receita_mi"]
];
function mapearConta(grupo, nome) {
  for (var i = 0; i < MAPA.length; i++) {
    if (MAPA[i][0] === grupo && MAPA[i][1].test(nome)) return MAPA[i][2];
  }
  return "g_" + grupo;
}
