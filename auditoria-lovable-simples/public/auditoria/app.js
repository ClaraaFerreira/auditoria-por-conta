/* ============ NÚCLEO: utilidades, armazenamento, importação, análises ============ */
var NIVEIS = ["Baixo", "Médio", "Alto", "Crítico"];
var ST_CONTA = ["Não iniciado", "Pendente de documentação", "Em análise", "Sem divergências", "Com divergências", "Necessita de procedimento adicional", "Concluído"];
var ST_DOC = ["Documentação não solicitada", "Solicitada", "Recebida parcialmente", "Recebida integralmente", "Em análise", "Aceita como evidência para o procedimento", "Rejeitada ou insuficiente"];
var CLASSIF = ["Saldo aparentemente consistente", "Saldo com divergência identificada", "Saldo sem evidência suficiente", "Saldo que necessita de procedimentos adicionais", "Distorção identificada e quantificada"];
var GRUPOS = { ativo: "Ativo", passivo: "Passivo", pl: "Patrimônio líquido", dre: "DRE" };

function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function num(v) { if (typeof v === "number") return v; if (v == null || v === "") return null; var s = String(v).trim().replace(/\s/g, ""); if (/^-?[\d.]+,\d+$/.test(s)) s = s.replace(/\./g, "").replace(",", "."); var n = Number(s); return isFinite(n) ? n : null; }
function fmt(n, d) { if (n == null || !isFinite(n)) return "—"; return n.toLocaleString("pt-BR", { minimumFractionDigits: d == null ? 1 : d, maximumFractionDigits: d == null ? 1 : d }); }
function pct(n, d) { if (n == null || !isFinite(n)) return "—"; return (n * 100).toLocaleString("pt-BR", { minimumFractionDigits: d == null ? 1 : d, maximumFractionDigits: d == null ? 1 : d }) + "%"; }
function slug(s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 32) || "x"; }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function hoje() { return new Date().toISOString().slice(0, 10); }
function agora() { return new Date().toISOString(); }
function dataBR(iso) { if (!iso) return "—"; var d = String(iso).slice(0, 10).split("-"); return d.length === 3 ? d[2] + "/" + d[1] + "/" + d[0] : String(iso); }
function hora(iso) { if (!iso) return ""; var d = new Date(iso); return isNaN(d) ? "" : d.toLocaleString("pt-BR"); }
function nivelIdx(n) { var i = NIVEIS.indexOf(n); return i < 0 ? 1 : i; }
function clone(o) { return JSON.parse(JSON.stringify(o == null ? null : o)); }

/* ---------- Armazenamento: db da página (compartilhado) ou navegador ---------- */
function LocalAdapter() {
  var KEY = "auditoria-por-conta-v1", mem = {};
  try { mem = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { mem = {}; }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }
  function snap(id, data) { return { id: id, exists: data !== undefined, data: function () { return data === undefined ? undefined : clone(data); } }; }
  return {
    doc: function (p) { return {
      get: function () { return Promise.resolve(snap(p.split("/").pop(), mem[p])); },
      set: function (d) { mem[p] = clone(d); persist(); return Promise.resolve(); },
      delete: function () { delete mem[p]; persist(); return Promise.resolve(); } }; },
    collection: function (p) { return { get: function () {
      var n = p.split("/").length + 1, docs = [];
      Object.keys(mem).sort().forEach(function (k) { if (k.indexOf(p + "/") === 0 && k.split("/").length === n) docs.push(snap(k.split("/").pop(), mem[k])); });
      return Promise.resolve({ docs: docs, size: docs.length, empty: !docs.length }); } }; }
  };
}

var Store = {
  modo: "local", db: null, filas: {},
  usar: function (db) { this.db = db; this.modo = db ? "db" : "local"; if (!db) this.db = LocalAdapter(); },
  get: function (p) { return this.db.doc(p).get().then(function (s) { return s.exists ? s.data() : null; }); },
  lista: function (p) { return this.db.collection(p).get().then(function (s) { var o = {}; s.docs.forEach(function (d) { o[d.id] = d.data(); }); return o; }); },
  del: function (p) { return this.db.doc(p).delete(); },
  /* Uma escrita por vez por documento, agrupando mudanças rápidas */
  set: function (p, dados, imediato) {
    var self = this, f = this.filas[p] || (this.filas[p] = { t: null, ativo: false, pend: null });
    f.pend = clone(dados);
    clearTimeout(f.t);
    var rodar = function () {
      if (f.ativo || !f.pend) return;
      var d = f.pend; f.pend = null; f.ativo = true; UI.salvando(1);
      self.db.doc(p).set(d).then(function () { f.ativo = false; UI.salvando(-1); if (f.pend) rodar(); },
        function (e) { f.ativo = false; UI.salvando(-1); UI.erroGravacao(e); });
    };
    if (imediato) rodar(); else f.t = setTimeout(rodar, 700);
  }
};

/* ---------- Importação: lê a grade da planilha e monta BP, DRE e notas ---------- */
var RX = {
  bp: /balan[çc]o patrimonial/i, dre: /demonstra[çc][ãa]o do resultado|^dre\b/i,
  at: /^(ativo total|total do ativo)/i, ac: /^ativo circulante/i, anc: /^ativo n[ãa]o circulante/i, rlp: /realiz[áa]vel a longo prazo/i,
  pc: /^passivo circulante/i, pnc: /^passivo n[ãa]o circulante/i, pltot: /^patrim[ôo.]*\s*l[ií]quido(?!.*n[ãa]o controlador)/i,
  nc: /n[ãa]o controlador/i, ptot: /passivo total|total do passivo/i,
  sub: /^(receita l[ií]quida$|receita l[ií]quida total|lucro bruto|resultado operacional|resultado antes|resultado l[ií]quido das opera[çc][õo]es continuadas|lucro \(preju[ií]zo\) l[ií]quido|lucro l[ií]quido|preju[ií]zo l[ií]quido|total )/i,
  atrib: /^atribu[ií]vel/i, nota: /^nota\b/i
};
function textoCel(v) { return v == null ? "" : (typeof v === "string" ? v : String(v)); }

function acharBlocos(grid) {
  var r = { bp: null, dre: null, resp: null, plan: null };
  for (var i = 0; i < grid.length; i++) for (var j = 0; j < (grid[i] || []).length; j++) {
    var t = textoCel(grid[i][j]).trim();
    if (!t) continue;
    if (!r.bp && RX.bp.test(t)) r.bp = { lin: i, col: j, titulo: t, periodo: textoCel(grid[i][j + 1]) };
    else if (!r.dre && RX.dre.test(t)) r.dre = { lin: i, col: j, titulo: t, periodo: textoCel(grid[i][j + 1]) };
    else if (!r.resp && /^respons[áa]vel/i.test(t)) r.resp = { lin: i, col: j, titulo: t };
    else if (!r.plan && /^planejamento/i.test(t)) r.plan = { lin: i, col: j, titulo: t };
  }
  /* Sem cabeçalho: procura "Ativo circulante" e "Receita" como âncoras */
  if (!r.bp) outer: for (i = 0; i < grid.length; i++) for (j = 0; j < (grid[i] || []).length; j++) if (RX.ac.test(textoCel(grid[i][j]).trim())) { r.bp = { lin: i - 1, col: j, titulo: "Balanço Patrimonial", periodo: "" }; break outer; }
  if (!r.dre) outer2: for (i = 0; i < grid.length; i++) for (j = 0; j < (grid[i] || []).length; j++) if (/^receita/i.test(textoCel(grid[i][j]).trim()) && (!r.bp || j !== r.bp.col)) { r.dre = { lin: i - 1, col: j, titulo: "Demonstração do Resultado", periodo: "" }; break outer2; }
  return r;
}

function parseGrid(grid, overrides) {
  overrides = overrides || {};
  var B = acharBlocos(grid), linhas = [], usados = {};
  function novoId(sec, nome) { var b = sec + "-" + slug(nome), id = b, k = 2; while (usados[id]) id = b + "-" + (k++); usados[id] = 1; return id; }
  var unidade = /milh[õo]es/i.test((B.bp && B.bp.titulo) || "") ? "R$ milhões" : /mil\b/i.test((B.bp && B.bp.titulo) || "") ? "R$ mil" : "R$";

  if (B.bp) {
    var lado = "ativo", sub = null, dentroRLP = false, ordem = 0;
    for (var i = B.bp.lin + 1; i < grid.length; i++) {
      var bruto = textoCel((grid[i] || [])[B.bp.col]), nome = bruto.trim(), v = num((grid[i] || [])[B.bp.col + 1]);
      if (!nome) continue;
      var ind = /^\s+/.test(bruto), L = { sec: "bp", nome: nome, valor: v, obs: textoCel((grid[i] || [])[B.bp.col + 2]).trim(), linha: i + 1, ordem: ordem++ };
      if (RX.at.test(nome)) { L.tipo = "subtotal"; L.nivel = 0; L.chave = "AT"; L.grupo = "ativo"; dentroRLP = false; }
      else if (RX.ac.test(nome)) { L.tipo = "subtotal"; L.nivel = 0; L.chave = "AC"; L.grupo = "ativo"; sub = "Ativo circulante"; dentroRLP = false; }
      else if (RX.anc.test(nome)) { L.tipo = "subtotal"; L.nivel = 0; L.chave = "ANC"; L.grupo = "ativo"; sub = "Ativo não circulante"; dentroRLP = false; }
      else if (RX.rlp.test(nome)) { L.tipo = "subtotal"; L.nivel = 1; L.chave = "RLP"; L.grupo = "ativo"; dentroRLP = true; }
      else if (RX.ptot.test(nome)) { L.tipo = "subtotal"; L.nivel = 0; L.chave = "PT"; L.grupo = "passivo"; lado = "fim"; }
      else if (RX.pc.test(nome)) { lado = "passivo"; L.tipo = "subtotal"; L.nivel = 0; L.chave = "PC"; L.grupo = "passivo"; sub = "Passivo circulante"; dentroRLP = false; }
      else if (RX.pnc.test(nome)) { lado = "passivo"; L.tipo = "subtotal"; L.nivel = 0; L.chave = "PNC"; L.grupo = "passivo"; sub = "Passivo não circulante"; dentroRLP = false; }
      else if (RX.nc.test(nome) && lado === "pl") { L.tipo = "conta"; L.nivel = 0; L.grupo = "pl"; L.sub = "Patrimônio líquido"; L.chave = "NC"; }
      else if (RX.pltot.test(nome)) { lado = "pl"; L.tipo = "subtotal"; L.nivel = 0; L.chave = "PLC"; L.grupo = "pl"; sub = "Patrimônio líquido"; dentroRLP = false; }
      else {
        if (lado === "fim") continue;
        if (dentroRLP && !ind) dentroRLP = false;
        L.tipo = "conta"; L.nivel = dentroRLP ? 2 : 1; L.grupo = lado;
        L.sub = sub + (dentroRLP ? " › Realizável a longo prazo" : "");
      }
      if (!L.sub) L.sub = sub || "";
      L.id = novoId("bp", (L.sub || "") + "-" + nome);
      linhas.push(L);
      if (lado === "fim") break;
    }
  }

  if (B.dre) {
    var cat = "", notaAtual = null, ordemD = 0;
    for (i = B.dre.lin + 1; i < grid.length; i++) {
      var nm = textoCel((grid[i] || [])[B.dre.col]).trim(), val = num((grid[i] || [])[B.dre.col + 1]), ob = textoCel((grid[i] || [])[B.dre.col + 2]).trim();
      if (!nm) continue;
      if (RX.nota.test(nm)) { notaAtual = { titulo: nm, mpm: /desempenho|ebitda|mpm/i.test(nm) }; continue; }
      var D = { nome: nm, valor: val, obs: ob, linha: i + 1, ordem: ordemD++ };
      if (notaAtual) {
        D.sec = "nota"; D.nota = notaAtual.titulo; D.grupo = "dre"; D.mpm = notaAtual.mpm;
        D.tipo = notaAtual.mpm && /ebitda|mpm/i.test(nm) ? "mpm" : "info";
      } else if (val == null && nm === nm.toUpperCase() && /[A-ZÇÃÕÁÉÍÓÚ]/.test(nm)) { cat = nm; continue; }
      else {
        D.sec = "dre"; D.grupo = "dre"; D.cat = cat || "Resultado";
        D.tipo = RX.sub.test(nm) ? "subtotal" : "conta";
        if (RX.atrib.test(nm)) D.atrib = true;
      }
      D.id = novoId(D.sec === "nota" ? "nota" : "dre", nm);
      linhas.push(D);
    }
  }

  linhas.forEach(function (L) {
    var o = overrides[L.id] || {};
    if (o.tipo) L.tipo = o.tipo;
    L.libAuto = L.tipo === "subtotal" ? "subtotal" : L.tipo === "mpm" ? "mpm" : L.tipo === "info" ? null : mapearConta(L.grupo, L.nome);
    L.lib = o.lib || L.libAuto;
  });

  var plan = { equipe: [], datas: [], previsto: "", execucao: "" };
  if (B.resp) {
    for (i = B.resp.lin + 2; i < Math.min(grid.length, B.resp.lin + 12); i++) {
      var n0 = textoCel((grid[i] || [])[B.resp.col]).trim();
      if (n0) plan.equipe.push({ nome: n0, email: textoCel((grid[i] || [])[B.resp.col + 1]).trim(), contato: textoCel((grid[i] || [])[B.resp.col + 2]).trim() });
    }
  }
  if (B.plan) {
    plan.previsto = textoCel((grid[B.plan.lin + 2] || [])[B.plan.col]).trim();
    plan.execucao = textoCel((grid[B.plan.lin + 2] || [])[B.plan.col + 1]).trim();
    for (i = B.plan.lin + 3; i < grid.length; i++) { var dt = (grid[i] || [])[B.plan.col]; if (dt) plan.datas.push(String(dt).slice(0, 10)); }
  }
  return { linhas: linhas, blocos: B, unidade: unidade, periodo: (B.bp && B.bp.periodo) || (B.dre && B.dre.periodo) || "", tituloDRE: (B.dre && B.dre.titulo) || "", plan: plan };
}

/* ---------- Recálculos: subtotais, equação patrimonial, DRE e MPM ---------- */
function checagens(P) {
  var out = [], L = P.linhas, tol = 0.01, i, j;
  var bp = L.filter(function (x) { return x.sec === "bp"; });
  function add(id, nome, esperado, apresentado, regra) { out.push({ id: id, nome: nome, esperado: esperado, apresentado: apresentado, dif: (apresentado || 0) - esperado, ok: Math.abs((apresentado || 0) - esperado) <= tol, regra: regra }); }
  for (i = 0; i < bp.length; i++) {
    var x = bp[i];
    if (x.tipo !== "subtotal" || x.chave === "AT" || x.chave === "PT") continue;
    var soma = 0, alvo = x.chave === "RLP" ? 2 : 1;
    for (j = i + 1; j < bp.length; j++) {
      var y = bp[j];
      if (y.nivel < alvo || (y.nivel === 0)) break;
      if (y.nivel === alvo) soma += y.valor || 0;
    }
    add(x.id, x.nome, soma, x.valor, "Soma das contas do grupo");
  }
  var AT = bp.find(function (x) { return x.chave === "AT"; }), PT = bp.find(function (x) { return x.chave === "PT"; });
  var somaAt = bp.filter(function (x) { return x.grupo === "ativo" && x.nivel === 0 && x.chave !== "AT"; }).reduce(function (a, b) { return a + (b.valor || 0); }, 0);
  var somaPt = bp.filter(function (x) { return (x.grupo === "passivo" || x.grupo === "pl") && x.nivel === 0 && x.chave !== "PT"; }).reduce(function (a, b) { return a + (b.valor || 0); }, 0);
  if (AT) add(AT.id, AT.nome, somaAt, AT.valor, "Ativo circulante + não circulante");
  if (PT) add(PT.id, PT.nome, somaPt, PT.valor, "Passivo circulante + não circulante + PL (controladores e não controladores)");
  var equacao = AT && PT ? { ativo: AT.valor, passivoPl: PT.valor, dif: (AT.valor || 0) - (PT.valor || 0) } : null;

  var dre = L.filter(function (x) { return x.sec === "dre"; }), run = 0, catSoma = 0, catAtual = null, ultimoLucro = null;
  dre.forEach(function (x) {
    if (x.cat !== catAtual) { catAtual = x.cat; catSoma = 0; }
    if (x.atrib) return;
    if (x.tipo === "conta") { run += x.valor || 0; catSoma += x.valor || 0; }
    else if (x.tipo === "subtotal") {
      if (/^total/i.test(x.nome)) add(x.id, x.nome, catSoma, x.valor, "Soma das linhas da categoria " + x.cat);
      else { add(x.id, x.nome, run, x.valor, "Soma acumulada das linhas anteriores da DRE"); run = x.valor || 0; ultimoLucro = x; }
    }
  });
  var atr = dre.filter(function (x) { return x.atrib; });
  if (atr.length && ultimoLucro) add(atr[0].id, "Lucro atribuível (controladores + não controladores)", ultimoLucro.valor, atr.reduce(function (a, b) { return a + (b.valor || 0); }, 0), "Soma dos atribuíveis = " + ultimoLucro.nome);

  var mp = L.filter(function (x) { return x.sec === "nota" && x.mpm; }), r2 = null;
  mp.forEach(function (x) {
    if (r2 === null) { r2 = x.valor || 0; return; }
    if (x.tipo === "mpm") { add(x.id, x.nome, r2, x.valor, "Conciliação da medida de desempenho a partir do subtotal da DRE"); r2 = x.valor || 0; }
    else r2 += x.valor || 0;
  });
  return { itens: out, equacao: equacao };
}

/* ---------- Procedimentos analíticos automáticos (sinalizam, não concluem) ---------- */
function alertas(A) {
  var P = A.P, L = P.linhas, out = [], m = A.meta.materialidade || {}, exec = num(m.execucao), triv = num(m.trivial);
  var ck = A.ck;
  ck.itens.forEach(function (c) {
    if (!c.ok) out.push({ n: "vermelho", id: c.id, t: "Subtotal não fecha: " + c.nome, x: "Recalculado " + fmt(c.esperado, 3) + " × apresentado " + fmt(c.apresentado, 3) + " (diferença " + fmt(c.dif, 3) + "). Regra: " + c.regra + "." });
  });
  if (ck.equacao) {
    if (Math.abs(ck.equacao.dif) > 0.01) out.push({ n: "vermelho", t: "Equação patrimonial não fecha", x: "Ativo total " + fmt(ck.equacao.ativo, 3) + " × passivo + PL " + fmt(ck.equacao.passivoPl, 3) + "." });
    else out.push({ n: "verde", t: "Equação patrimonial fechada", x: "Ativo total = passivo + patrimônio líquido = " + fmt(ck.equacao.ativo, 3) + "." });
  }
  var falhas = ck.itens.filter(function (c) { return !c.ok; }).length;
  if (!falhas && ck.itens.length) out.push({ n: "verde", t: "Subtotais conferidos", x: ck.itens.length + " subtotais e totais recalculados sem diferença." });

  L.forEach(function (x) {
    if (x.tipo !== "conta" || x.valor == null) return;
    if (x.valor === 0) { out.push({ n: "cinza", id: x.id, t: "Saldo zero: " + x.nome, x: "Confirmar integridade: verificar se deveria haver saldo nesta conta no período." }); return; }
    var neg = x.valor < 0;
    if ((x.grupo === "ativo" || x.grupo === "passivo") && neg) out.push({ n: "amarelo", id: x.id, t: "Saldo com sinal atípico: " + x.nome, x: "Conta de " + GRUPOS[x.grupo].toLowerCase() + " com saldo negativo (" + fmt(x.valor, 3) + "). Verificar classificação ou compensação indevida." });
    if (x.grupo === "pl" && neg && !/tesouraria|preju/i.test(x.nome)) out.push({ n: "amarelo", id: x.id, t: "Saldo negativo no PL: " + x.nome, x: "Saldo de " + fmt(x.valor, 3) + ". Pode ser legítimo, mas exige entender a composição." });
    if (x.sec === "dre" && /^receita/i.test(x.nome) && neg) out.push({ n: "amarelo", id: x.id, t: "Receita negativa: " + x.nome, x: "Verificar deduções e estornos." });
    if (x.sec === "dre" && /^(custo|despesa)/i.test(x.nome) && !neg) out.push({ n: "amarelo", id: x.id, t: "Custo ou despesa positiva: " + x.nome, x: "Verificar sinal e reversões." });
    if (exec && Math.abs(x.valor) >= exec) out.push({ n: "cinza", id: x.id, t: "Acima da materialidade para execução: " + x.nome, x: "Saldo " + fmt(x.valor) + " ≥ " + fmt(exec) + ". Conta significativa: procedimentos substantivos obrigatórios." , sig: true });
    if (A.ant && A.ant[x.id] != null) {
      var a = A.ant[x.id], dv = x.valor - a, vr = a ? dv / Math.abs(a) : null;
      if (vr != null && Math.abs(vr) >= 0.2 && (!triv || Math.abs(dv) > triv)) out.push({ n: "amarelo", id: x.id, t: "Variação expressiva: " + x.nome, x: "De " + fmt(a) + " para " + fmt(x.valor) + " (" + pct(vr) + "). Obter explicação da administração e corroborar; variação não é, por si só, erro." });
    }
    if (x.obs && /estimativ|confirmar|pendente|n[ãa]o dispon/i.test(x.obs)) out.push({ n: "amarelo", id: x.id, t: "Informação dependente de confirmação: " + x.nome, x: x.obs });
  });
  L.forEach(function (x) { if ((x.tipo === "subtotal" || x.tipo === "mpm") && x.obs && /pendente|confirmar|estimativ/i.test(x.obs)) out.push({ n: "amarelo", id: x.id, t: "Pendência indicada na planilha: " + x.nome, x: x.obs }); });

  var rp = L.find(function (x) { return x.lib === "resultado_periodo"; }), lc = L.find(function (x) { return x.atrib && /controladores/i.test(x.nome) && !/n[ãa]o/i.test(x.nome); });
  if (rp && lc && rp.valor != null && lc.valor != null && Math.abs(rp.valor - lc.valor) > 0.01) out.push({ n: "amarelo", id: rp.id, t: "Resultado do período no PL ≠ lucro atribuível aos controladores na DRE", x: "PL: " + fmt(rp.valor, 3) + " × DRE: " + fmt(lc.valor, 3) + ". O balanço mostra posição acumulada; a DRE pode ser só do trimestre. Conciliar com a DRE acumulada do exercício e com JCP e dividendos intermediários." });

  var porLib = {};
  L.forEach(function (x) { if (x.sec === "bp" && x.tipo === "conta") (porLib[x.lib] = porLib[x.lib] || []).push(x); });
  Object.keys(porLib).forEach(function (k) {
    var g = porLib[k], nomes = {};
    g.forEach(function (x) { nomes[x.nome.toLowerCase().trim()] = x; });
    if (k !== "outros_ativos" && k !== "outros_passivos" && Object.keys(nomes).length > 1 && g.every(function (x) { return x.grupo === g[0].grupo; }) && /arrendamento/.test(k)) out.push({ n: "cinza", id: g[g.length - 1].id, t: "Nomenclatura diferente para a mesma natureza", x: g.map(function (x) { return "“" + x.nome + "” (" + x.sub + ")"; }).join(" e ") + ". Padronizar a apresentação entre circulante e não circulante." });
  });
  if (/cpc 51|ifrs 18/i.test(P.tituloDRE)) out.push({ n: "amarelo", t: "DRE apresentada no formato do CPC 51 / IFRS 18", x: "O IFRS 18 vale para exercícios iniciados a partir de 1/1/2027. Para o período " + (P.periodo || "analisado") + ", validar a vigência do CPC 51 e se trata de adoção antecipada permitida e divulgada ou de simulação para fins de análise." });
  if (!A.ant) out.push({ n: "cinza", t: "Sem período comparativo", x: "Análise horizontal e variações dependem do período anterior. Importe a planilha do período comparativo em Planejamento." });
  if (!exec) out.push({ n: "amarelo", t: "Materialidade não definida", x: "Informe a materialidade global, a de execução e o limite claramente trivial em Planejamento. As sugestões do app são estimativas." });
  return out;
}

/* ---------- Riscos por conta ---------- */
function riscoConta(A, L, W) {
  var lib = LIB[L.lib] || LIB["g_" + L.grupo] || LIB.subtotal, m = A.meta.materialidade || {}, exec = num(m.execucao), triv = num(m.trivial);
  var v = Math.abs(L.valor || 0), riBase = nivelIdx(lib.ri), ri = riBase, riJ = lib.riJ;
  if (L.valor === 0) { ri = Math.min(ri, 0); riJ = "Saldo zero: risco concentrado na integridade (verificar se deveria haver saldo). " + lib.riJ; }
  else if (triv && v < triv && !lib.est) { ri = Math.max(0, ri - 1); riJ = "Saldo abaixo do limite claramente trivial; risco reduzido em um nível. " + lib.riJ; }
  else if (exec && v >= exec && ri < 2 && lib.est) { ri = 2; riJ = "Saldo acima da materialidade para execução e sujeito a estimativa. " + lib.riJ; }
  W = W || {};
  var r = W.riscos || {};
  var riF = r.ri ? nivelIdx(r.ri) : ri;
  var rc = r.rc ? nivelIdx(r.rc) : 2;
  var rcJ = r.rcJ || (r.rc ? "" : "Controles não testados: risco de controle mantido elevado até obter evidência de eficácia (NBC TA 315 e 330).");
  var rdr = r.rdr ? nivelIdx(r.rdr) : Math.min(3, Math.ceil((2 * riF + rc) / 3));
  return {
    ri: NIVEIS[riF], riJ: r.riJ || riJ, riSug: NIVEIS[ri], rc: NIVEIS[rc], rcJ: rcJ,
    rdr: NIVEIS[rdr], rdrAuto: !r.rdr, rdrJ: r.rdrJ || "Critério do aplicativo: (2 × risco inerente + risco de controle) ÷ 3, arredondado para cima. Ajuste com julgamento profissional se necessário.",
    fr: r.fr || lib.fr, frJ: r.frJ || lib.frJ,
    mat: exec ? v / exec : null, est: !!lib.est,
    qual: r.qual || "", compl: r.compl || (lib.est ? "Envolve estimativa contábil (NBC TA 540)." : "Operações rotineiras.")
  };
}
/* ============ VERSÃO SIMPLES: Contas e programas + Gerar relatório ============ */
var S = { audits: {}, aid: null, A: null, cap: {}, view: "contas", grupo: "ativo", conta: null, q: "", rel: null };
var $ = function (s, r) { return (r || document).querySelector(s); };
var UI = { salvando: function () {}, erroGravacao: function () { aviso("Não foi possível salvar agora.", "erro"); } };
function aviso(msg, tipo) { var t = $("#toast"); t.textContent = msg; t.className = "toast on " + (tipo || ""); clearTimeout(aviso._t); aviso._t = setTimeout(function () { t.className = "toast"; }, 4200); }
function chip(txt, cls) { return '<span class="chip ' + (cls || "") + '">' + esc(txt) + "</span>"; }
function corNivel(n) { return { "Baixo": "ok", "Médio": "neu", "Alto": "warn", "Crítico": "bad" }[n] || "neu"; }
function contaPorId(id) { return S.A && S.A.P.linhas.find(function (x) { return x.id === id; }); }
function libDe(L) { return LIB[L.lib] || LIB["g_" + L.grupo] || LIB.subtotal; }

/* ---------- Materialidade estimada (pode ser substituída pelo auditor) ---------- */
function linha(rx, sec) { return S.A.P.linhas.find(function (x) { return (!sec || x.sec === sec) && rx.test(x.nome); }); }
function chaveV(k) { var x = S.A.P.linhas.find(function (y) { return y.chave === k; }); return x ? x.valor : null; }
function somaLib(k, grupo) { return S.A.P.linhas.filter(function (x) { return x.tipo === "conta" && x.lib === k && (!grupo || x.grupo === grupo); }).reduce(function (s, x) { return s + (x.valor || 0); }, 0); }
function materialidade() {
  var m = S.A.meta.materialidade || {}, g = num(m.global);
  if (g) return { global: g, execucao: num(m.execucao) || g * 0.75, trivial: num(m.trivial) || g * 0.05, base: m.justificativa || "Informada pelo auditor", estimada: false };
  var rat = (linha(/^resultado antes dos tributos/i, "dre") || {}).valor, rl = (linha(/^receita l[ií]quida$/i, "dre") || {}).valor, at = chaveV("AT");
  var base, v;
  var tri = /\dT\d{2}|trimestr/i.test(S.A.meta.periodo || S.A.P.periodo || "");
  if (rat > 0) { v = rat * (tri ? 4 : 1) * 0.05; base = "5% do resultado antes dos tributos" + (tri ? " anualizado (trimestre " + fmt(rat) + " × 4)" : " (" + fmt(rat) + ")"); }
  else if (rl) { v = Math.abs(rl) * 0.01; base = "1% da receita líquida (" + fmt(rl) + ")"; }
  else { v = (at || 0) * 0.01; base = "1% do ativo total (" + fmt(at) + ")"; }
  return { global: v, execucao: v * 0.75, trivial: v * 0.05, base: base, estimada: true };
}
function montar(meta) {
  var P = parseGrid(JSON.parse(meta.grid || "[]"), meta.overrides || {});
  var A = { meta: meta, P: P, ck: checagens(P), contas: {}, ant: null };
  S.A = A; var mt = materialidade();
  A.metaCalc = { materialidade: { global: mt.global, execucao: mt.execucao, trivial: mt.trivial } };
  A.al = alertas({ P: P, ck: A.ck, meta: A.metaCalc, ant: null }).filter(function (a) { return !/Materialidade não definida|Sem período comparativo/.test(a.t); });
  A.mt = mt;
  return A;
}
function risco(L) { var r = riscoConta({ meta: S.A.metaCalc }, L, {}); r.rdr = r.ri; return r; }

/* ---------- Estrutura ---------- */
function render() {
  var sel = $("#selAud");
  sel.innerHTML = Object.keys(S.audits).map(function (k) { var a = S.audits[k]; return '<option value="' + esc(k) + '"' + (k === S.aid ? " selected" : "") + ">" + esc((a.empresa || "Empresa") + " · " + (a.periodo || "")) + "</option>"; }).join("") + '<option value="__nova">+ Importar outra planilha (.xlsx)</option>';
  document.querySelectorAll(".top nav a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + S.view); });
  var m = $("#main");
  if (!S.A) { m.innerHTML = '<section class="vazio"><h1>Auditoria por conta</h1><p>Importe uma planilha Excel com o Balanço Patrimonial e a DRE. O aplicativo mostra o que olhar em cada conta e gera um relatório de auditoria com as informações disponíveis.</p><label class="btn pri">Importar planilha (.xlsx)<input type="file" accept=".xlsx,.xls" data-act="arquivo" hidden></label></section>'; return; }
  m.innerHTML = S.view === "relatorio" ? telaRelatorio() : telaContas();
}

/* ---------- Contas e programas ---------- */
function telaContas() {
  var A = S.A, g = S.grupo, q = S.q.toLowerCase();
  var ls = A.P.linhas.filter(function (x) { return x.grupo === g && (x.tipo === "conta" || x.tipo === "mpm") && (g !== "dre" || x.sec !== "nota" || x.tipo === "mpm") && (!q || x.nome.toLowerCase().indexOf(q) >= 0); });
  if (!S.conta || !ls.some(function (x) { return x.id === S.conta; })) S.conta = ls[0] && ls[0].id;
  var h = '<header class="tit"><div><h1>Contas e programas</h1><p class="sub">' + esc(A.meta.empresa) + " · " + esc(A.meta.periodo || A.P.periodo) + " · " + esc(A.P.unidade) + '. Escolha uma conta para ver o que precisa ser olhado.</p></div></header>';
  h += '<div class="grupos" role="tablist">' + Object.keys(GRUPOS).map(function (k) { var n = A.P.linhas.filter(function (x) { return x.grupo === k && (x.tipo === "conta" || x.tipo === "mpm"); }).length; return '<button data-grupo="' + k + '" class="' + (g === k ? "on" : "") + '">' + GRUPOS[k] + ' <span class="cnt">' + n + "</span></button>"; }).join("") + "</div>";
  h += '<div class="duas"><aside class="lista"><input type="search" placeholder="Buscar conta" value="' + esc(S.q) + '" data-q>';
  var sub = null;
  ls.forEach(function (x) {
    var s = x.sec === "nota" ? "Notas" : (x.sub || x.cat || "");
    if (s !== sub) { sub = s; h += '<p class="lsub">' + esc(s) + "</p>"; }
    var r = risco(x);
    h += '<button class="item' + (x.id === S.conta ? " on" : "") + '" data-conta="' + esc(x.id) + '"><span>' + esc(x.nome) + '</span><span class="num">' + fmt(x.valor) + "</span>" + (x.tipo === "conta" ? '<i class="r ' + corNivel(r.rdr) + '" title="Risco ' + esc(r.rdr) + '"></i>' : "") + "</button>";
  });
  h += "</aside><section class=\"ficha\">" + (S.conta ? fichaConta(contaPorId(S.conta)) : "<p>Nenhuma conta.</p>") + "</section></div>";
  return h;
}
function fichaConta(L) {
  var A = S.A, lib = libDe(L), r = risco(L), mt = A.mt;
  var tot = L.sec === "bp" ? chaveV("AT") : (linha(/^receita l[ií]quida$/i, "dre") || {}).valor;
  var av = tot && L.valor != null ? L.valor / tot : null, sig = Math.abs(L.valor || 0) >= mt.execucao;
  var al = A.al.filter(function (a) { return a.id === L.id && a.n !== "cinza"; });
  var h = '<div class="fhead"><div><p class="mini">' + esc(GRUPOS[L.grupo]) + (L.sub ? " › " + esc(L.sub) : L.cat ? " › " + esc(L.cat) : "") + "</p><h2>" + esc(L.nome) + '</h2><p class="mini">Programa: ' + esc(lib.nome) + '</p></div><div class="fval"><b>' + fmt(L.valor, 3) + "</b><span>" + esc(A.P.unidade) + (av != null ? " · " + pct(av) + (L.sec === "bp" ? " do ativo" : " da receita") : "") + "</span></div></div>";
  h += '<p class="tags">' + chip("Risco " + r.rdr, corNivel(r.rdr)) + (sig ? chip("Conta significativa", "warn") : chip("Abaixo da materialidade", "neu")) + (lib.est ? chip("Envolve estimativa", "info") : "") + "</p>";
  h += '<p class="nat">' + esc(lib.nat) + "</p>";
  if (L.obs) h += '<p class="obsp"><b>Observação da planilha:</b> ' + esc(L.obs) + "</p>";
  if (al.length) h += '<div class="alertas">' + al.map(function (a) { return '<p class="' + a.n + '"><b>' + esc(a.t) + "</b> " + esc(a.x) + "</p>"; }).join("") + "</div>";
  h += '<h3>O que olhar</h3><ul class="olhar">' + lib.conf.map(function (c) { return "<li><b>" + esc(AFIRM[c[0]][0]) + ":</b> " + esc(c[1]) + "</li>"; }).join("") + "</ul>";
  h += '<h3>Documentos a pedir</h3><ul class="docs">' + lib.ess.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + lib.comp.map(function (d) { return '<li class="comp">' + esc(d) + " <span>(complementar)</span></li>"; }).join("") + "</ul>";
  h += '<h3>Como testar</h3><ol class="testes">' + lib.testes.map(function (t) { return "<li><b>" + esc(t.n) + "</b><span>" + esc(t.como) + "</span><span class=\"cmp\">Comparar: " + esc(t.comp) + "</span></li>"; }).join("") + "</ol>";
  h += '<h3>Sinais de problema</h3><ul class="sinais">' + lib.inc.map(function (i) { return "<li>" + esc(i[0]) + " <span>→ " + esc(i[2]) + "</span></li>"; }).join("") + "</ul>";
  h += '<h3>Para concluir que o saldo está certo</h3><ul class="olhar">' + lib.cond.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>";
  h += '<p class="normas"><b>Normas:</b> ' + lib.nbc.map(function (n) { return "NBC TA " + n; }).concat(lib.cpc.map(function (c) { return /^\d/.test(c) ? "CPC " + c : c; })).join(" · ") + "</p>";
  return h;
}
/* ---------- Gerar relatório: auditoria com as informações disponíveis ---------- */
function indicadores() {
  var A = S.A, AC = chaveV("AC"), PC = chaveV("PC"), RLP = chaveV("RLP") || 0, PNC = chaveV("PNC"), AT = chaveV("AT"), PL = (chaveV("PLC") || 0) + (chaveV("NC") || 0);
  var RL = (linha(/^receita l[ií]quida$/i, "dre") || {}).valor, LB = (linha(/^lucro bruto/i, "dre") || {}).valor, RO = (linha(/^resultado operacional$/i, "dre") || {}).valor, RAT = (linha(/^resultado antes dos tributos/i, "dre") || {}).valor, LL = (linha(/^lucro \(preju[ií]zo\) l[ií]quido|^lucro l[ií]quido/i, "dre") || {}).valor;
  var IR = somaLib("ir_resultado"), div = somaLib("emprestimos", "passivo"), cx = somaLib("caixa") + somaLib("tvm"), DL = div - cx;
  var eb = (A.P.linhas.find(function (x) { return x.tipo === "mpm" && /ebitda/i.test(x.nome); }) || {}).valor, tri = /\dT\d{2}|trimestr/i.test(A.meta.periodo || A.P.periodo), ebA = eb != null ? eb * (tri ? 4 : 1) : null;
  var d = function (a, b) { return a != null && b ? a / b : null; }, out = [];
  function add(n, v, tipo, leitura) { if (v != null && isFinite(v)) out.push([n, tipo === "x" ? fmt(v, 2) + "x" : tipo === "%" ? pct(v) : fmt(v), leitura]); }
  add("Liquidez corrente (AC ÷ PC)", d(AC, PC), "x", d(AC, PC) >= 1 ? "Ativos de curto prazo cobrem as obrigações de curto prazo." : "Ativos de curto prazo não cobrem as obrigações de curto prazo: avaliar continuidade (NBC TA 570).");
  add("Liquidez geral ((AC + RLP) ÷ (PC + PNC))", d(AC + RLP, PC + PNC), "x", "Considera também os prazos longos; abaixo de 1 é comum em empresas com muito imobilizado financiado por dívida de longo prazo.");
  add("Endividamento ((PC + PNC) ÷ ativo total)", d(PC + PNC, AT), "%", "Parcela do ativo financiada por terceiros.");
  add("Composição do endividamento (PC ÷ passivo total)", d(PC, PC + PNC), "%", "Quanto das obrigações vence em até 12 meses.");
  add("Patrimônio líquido ÷ ativo total", d(PL, AT), "%", "Parcela do ativo financiada pelos acionistas (inclui não controladores).");
  add("Dívida bruta (empréstimos, financiamentos e debêntures)", div || null, "", "Soma das parcelas de curto e longo prazo.");
  add("Caixa e aplicações", cx || null, "", "Caixa, equivalentes e títulos e valores mobiliários.");
  add("Dívida líquida", div ? DL : null, "", "Dívida bruta menos caixa e aplicações.");
  if (ebA) add("Dívida líquida ÷ EBITDA" + (tri ? " (EBITDA do trimestre × 4)" : ""), d(DL, ebA), "x", "Alavancagem; o EBITDA é medida da administração, não auditada pelo app." + (tri ? " Anualização simples, apenas indicativa." : ""));
  add("Margem bruta", d(LB, RL), "%", "Lucro bruto sobre a receita líquida.");
  add("Margem operacional", d(RO, RL), "%", "Resultado operacional sobre a receita líquida.");
  add("Margem líquida", d(LL, RL), "%", "Lucro líquido sobre a receita líquida.");
  if (IR && RAT) add("Taxa efetiva de IR/CS", -IR / RAT, "%", Math.abs(-IR / RAT - 0.34) > 0.05 ? "Diferente da alíquota nominal de 34%: obter a reconciliação da taxa efetiva." : "Próxima da alíquota nominal de 34%.");
  return out;
}
function relatorioAuto() {
  var A = S.A, P = A.P, mt = A.mt, cs = P.linhas.filter(function (x) { return x.tipo === "conta"; });
  var AT = chaveV("AT"), RL = (linha(/^receita l[ií]quida$/i, "dre") || {}).valor;
  var sig = cs.filter(function (x) { return Math.abs(x.valor || 0) >= mt.execucao; }).sort(function (a, b) { return Math.abs(b.valor) - Math.abs(a.valor); });
  var peq = cs.filter(function (x) { return sig.indexOf(x) < 0; });
  var falhas = A.ck.itens.filter(function (c) { return !c.ok; }), eq = A.ck.equacao;
  var achados = A.al.filter(function (a) { return a.n === "vermelho" || a.n === "amarelo"; });
  var riscoAlto = cs.filter(function (x) { var r = risco(x).rdr; return r === "Alto" || r === "Crítico"; });
  var nivel = { vermelho: "Inconsistência", amarelo: "Atenção", verde: "Conferido", cinza: "Informação" };
  var sec = [];
  sec.push({ h: "1. Resumo", p: [
    "Foram analisadas " + cs.length + " contas do Balanço Patrimonial e da DRE de " + A.meta.empresa + " referentes a " + (A.meta.periodo || P.periodo) + " (" + P.unidade + ").",
    (eq ? (Math.abs(eq.dif) <= 0.01 ? "A equação patrimonial fecha (ativo = passivo + PL = " + fmt(eq.ativo, 3) + ")" : "A equação patrimonial NÃO fecha (diferença de " + fmt(eq.dif, 3) + ")") : "Balanço não identificado") + " e " + (falhas.length ? falhas.length + " de " + A.ck.itens.length + " subtotais apresentam diferença." : "todos os " + A.ck.itens.length + " subtotais conferem."),
    sig.length + " contas estão acima da materialidade para execução e concentram o trabalho; " + riscoAlto.length + " contas têm risco alto ou crítico.",
    achados.length ? achados.length + " pontos exigem atenção ou explicação da administração (seção 6)." : "Nenhum ponto de atenção identificado pelos procedimentos analíticos."] });
  sec.push({ h: "2. Escopo e limitações", p: [
    "Este relatório usa somente a planilha importada. Foram aplicados recálculos aritméticos, análise vertical, indicadores e procedimentos analíticos (NBC TA 520), e foi definido o programa de cada conta.",
    "Não foram examinados documentos, confirmações externas, contagens ou contratos. Por isso, este relatório NÃO emite opinião sobre as demonstrações (NBC TA 700): ele indica onde estão os riscos e o que precisa ser verificado."] });
  sec.push({ h: "3. Materialidade (NBC TA 320)", t: { cab: ["Item", "Valor", "Critério"], lin: [["Materialidade global", fmt(mt.global, 3), mt.base + (mt.estimada ? " — estimativa do app" : "")], ["Materialidade para execução", fmt(mt.execucao, 3), "75% da global"], ["Limite claramente trivial", fmt(mt.trivial, 3), "5% da global"]] }, p: mt.estimada ? ["Valores estimados para orientar o trabalho; devem ser confirmados pelo auditor responsável."] : null });
  sec.push({ h: "4. Recálculos aritméticos", t: { cab: ["Linha", "Regra", "Recalculado", "Apresentado", "Resultado"], lin: A.ck.itens.map(function (c) { return [c.nome, c.regra, fmt(c.esperado, 3), fmt(c.apresentado, 3), c.ok ? "Confere" : "Diferença " + fmt(c.dif, 3)]; }) } });
  sec.push({ h: "5. Indicadores", t: { cab: ["Indicador", "Valor", "Leitura"], lin: indicadores() } });
  sec.push({ h: "6. Achados dos procedimentos analíticos", t: { cab: ["Nível", "Ponto", "Detalhe"], lin: achados.map(function (a) { return [nivel[a.n], a.t, a.x]; }) }, p: achados.length ? ["Achados analíticos sinalizam onde investigar; não são, por si só, erros contábeis."] : ["Nenhum achado."] });
  sec.push({ h: "7. Composição do balanço (análise vertical)", t: { cab: ["Grupo", "Conta", "Saldo", "% do ativo total", "Risco", "Significativa"], lin: cs.filter(function (x) { return x.sec === "bp"; }).map(function (x) { return [GRUPOS[x.grupo] + (x.sub ? " › " + x.sub : ""), x.nome, fmt(x.valor, 3), AT ? pct(x.valor / AT) : "", risco(x).rdr, sig.indexOf(x) >= 0 ? "Sim" : "Não"]; }) } });
  sec.push({ h: "8. Composição do resultado (análise vertical)", t: { cab: ["Categoria", "Linha", "Valor", "% da receita líquida", "Risco"], lin: P.linhas.filter(function (x) { return x.sec === "dre"; }).map(function (x) { return [x.cat || "", x.nome + (x.tipo === "subtotal" ? " (subtotal)" : ""), fmt(x.valor, 3), RL ? pct(x.valor / RL) : "", x.tipo === "conta" ? risco(x).rdr : ""]; }) } });
  sec.push({ h: "9. Contas significativas — o que verificar", p: ["Contas com saldo acima da materialidade para execução, da maior para a menor. O programa completo de cada uma está em Contas e programas."], t: { cab: ["Conta", "Saldo", "Risco", "Foco principal", "Documentos-chave", "Achados"], lin: sig.map(function (x) {
    var lib = libDe(x), al = A.al.filter(function (a) { return a.id === x.id && (a.n === "amarelo" || a.n === "vermelho"); });
    return [x.nome + (x.sub ? " (" + x.sub + ")" : ""), fmt(x.valor, 3), risco(x).rdr, lib.conf.slice(0, 2).map(function (c) { return AFIRM[c[0]][0] + ": " + c[1]; }).join(" "), lib.ess.slice(0, 2).join("; "), al.map(function (a) { return a.t; }).join("; ") || "—"]; }) } });
  sec.push({ h: "10. Contas abaixo da materialidade para execução", t: { cab: ["Conta", "Saldo", "Tratamento sugerido"], lin: peq.map(function (x) { return [x.nome + (x.sub ? " (" + x.sub + ")" : ""), fmt(x.valor, 3), x.valor === 0 ? "Confirmar que não deveria haver saldo (integridade)" : libDe(x).est || risco(x).rdr === "Alto" || risco(x).rdr === "Crítico" ? "Procedimento analítico + teste de detalhe por ser estimativa ou de risco alto" : "Procedimento analítico e indagação"]; }) } });
  var prox = ["Confirmar a materialidade com o sócio responsável."];
  if (falhas.length) prox.push("Obter explicação para os subtotais que não fecham antes de qualquer outro teste.");
  achados.slice(0, 6).forEach(function (a) { prox.push("Esclarecer: " + a.t + "."); });
  prox.push("Solicitar os documentos-chave das " + sig.length + " contas significativas (seção 9) e executar os testes prioritários.");
  prox.push("Obter a DRE acumulada do exercício e o período comparativo para análise horizontal.");
  sec.push({ h: "11. Conclusão e próximos passos", p: [
    "Com base apenas nas informações da planilha, as demonstrações estão aritmeticamente " + (falhas.length || (eq && Math.abs(eq.dif) > 0.01) ? "inconsistentes em " + falhas.length + " ponto(s)" : "consistentes") + ". As áreas que concentram risco são: " + riscoAlto.filter(function (x) { return sig.indexOf(x) >= 0; }).map(function (x) { return x.nome; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 6).join(", ") + ".",
    "A conclusão sobre cada saldo depende de evidência documental ainda não obtida. Próximos passos:"].concat(prox.map(function (p, i) { return (i + 1) + ". " + p; })) });
  return { titulo: "Relatório de auditoria — procedimentos analíticos e programa por conta", sub: A.meta.empresa + " · " + (A.meta.periodo || P.periodo) + " · " + P.unidade, sec: sec, resumo: { contas: cs.length, sig: sig.length, alto: riscoAlto.length, achados: achados.length, falhas: falhas.length, eq: eq } };
}
function telaRelatorio() {
  var M = relatorioAuto(), r = M.resumo, mt = S.A.mt;
  var h = '<header class="tit"><div><h1>Gerar relatório</h1><p class="sub">Auditoria montada automaticamente com tudo o que a planilha permite verificar.</p></div><div class="acoes">' + (S.cap.downloads ? '<button class="btn pri" data-act="pdf">Baixar PDF</button><button class="btn" data-act="xls">Baixar Excel</button>' : '<span class="mini">Para baixar, abra a página no claude.ai.</span>') + "</div></header>";
  h += '<div class="kgrid"><div class="k"><b>' + r.contas + '</b><span>contas analisadas</span></div><div class="k"><b>' + r.sig + '</b><span>contas significativas</span></div><div class="k"><b>' + r.alto + '</b><span>com risco alto ou crítico</span></div><div class="k"><b>' + r.achados + '</b><span>pontos de atenção</span></div><div class="k ' + (r.falhas || (r.eq && Math.abs(r.eq.dif) > 0.01) ? "bad" : "ok") + '"><b>' + (r.falhas ? r.falhas + " falha(s)" : "OK") + "</b><span>recálculo dos subtotais</span></div></div>";
  h += '<div class="matbox"><b>Materialidade ' + (mt.estimada ? "estimada" : "informada") + ":</b> global " + fmt(mt.global) + " · execução " + fmt(mt.execucao) + " · trivial " + fmt(mt.trivial) + ' <span class="mini">(' + esc(mt.base) + ')</span><form class="linha" data-form="mat"><input name="g" inputmode="decimal" placeholder="Informar materialidade global"><button class="btn sm">Aplicar</button>' + (mt.estimada ? "" : '<button type="button" class="lnk" data-act="matAuto">Voltar à estimativa</button>') + "</form></div>";
  h += '<article class="rel">' + M.sec.map(function (s) {
    return "<h3>" + esc(s.h).replace(/\n/g, "</h3><h3>") + "</h3>" + (s.p || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      (s.t ? (s.t.lin.length ? '<div class="scroll"><table class="tab"><thead><tr>' + s.t.cab.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + s.t.lin.map(function (l) { return "<tr>" + l.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" : "<p>Nenhum item.</p>") : "");
  }).join("") + "</article>";
  S.rel = M;
  return h;
}
function pdfTxt(s) { return String(s == null ? "" : s).replace(/[—–]/g, "-").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/×/g, "x").replace(/÷/g, "/").replace(/≥/g, ">=").replace(/≤/g, "<=").replace(/›/g, ">").replace(/→/g, "->").replace(/…/g, "...").replace(/[•·]/g, "-").replace(/−/g, "-").replace(/[^\x00-\xFF]/g, "?"); }
function gerarPdf(M) {
  var J = window.jspdf && window.jspdf.jsPDF; if (!J) throw new Error("Gerador de PDF não carregou.");
  var d = new J({ orientation: "landscape", unit: "pt", format: "a4" }), W0 = d.internal.pageSize.getWidth(), H0 = d.internal.pageSize.getHeight(), y = 48, verde = [20, 83, 45];
  d.setFont("helvetica", "bold"); d.setFontSize(16); d.setTextColor(16, 20, 24); d.text(pdfTxt(M.titulo), 40, y); y += 18;
  d.setFont("helvetica", "normal"); d.setFontSize(9); d.setTextColor(90); d.text(pdfTxt(M.sub + " - gerado em " + new Date().toLocaleString("pt-BR")), 40, y); y += 22;
  M.sec.forEach(function (s) {
    s.h.split("\n").forEach(function (hh) { if (y > H0 - 80) { d.addPage(); y = 48; } d.setFont("helvetica", "bold"); d.setFontSize(11); d.setTextColor(verde[0], verde[1], verde[2]); d.text(pdfTxt(hh), 40, y); y += 15; });
    d.setFont("helvetica", "normal"); d.setFontSize(9); d.setTextColor(16, 20, 24);
    (s.p || []).forEach(function (p) { d.splitTextToSize(pdfTxt(p), W0 - 80).forEach(function (l) { if (y > H0 - 50) { d.addPage(); y = 48; } d.text(l, 40, y); y += 12; }); y += 4; });
    if (s.t && s.t.lin.length) { d.autoTable({ startY: y, head: [s.t.cab.map(pdfTxt)], body: s.t.lin.map(function (l) { return l.map(pdfTxt); }), margin: { left: 40, right: 40 }, styles: { fontSize: 7.5, cellPadding: 3 }, headStyles: { fillColor: verde, textColor: 255 }, alternateRowStyles: { fillColor: [244, 247, 245] } }); y = d.lastAutoTable.finalY + 16; }
    y += 4;
  });
  var n = d.internal.getNumberOfPages();
  for (var i = 1; i <= n; i++) { d.setPage(i); d.setFontSize(8); d.setTextColor(120); d.text(pdfTxt(S.A.meta.empresa + " - página " + i + " de " + n + " - relatório sem opinião de auditoria; procedimentos analíticos sobre a planilha importada"), 40, H0 - 20); }
  return d.output("blob");
}
function gerarXls(M) {
  var wb = XLSX.utils.book_new(), resumo = [[M.titulo], [M.sub], []], nomes = [];
  M.sec.forEach(function (s, i) { resumo.push([s.h.replace(/\n/g, " / ")]); (s.p || []).forEach(function (p) { resumo.push(["", p]); }); if (s.t) { var n = (i + 1) + " " + s.h.replace(/^\d+\.\s*/, "").replace(/[\\\/\?\*\[\]:]/g, ""); n = n.slice(0, 31); nomes.push([s, n]); resumo.push(["", "Tabela na aba: " + n]); } resumo.push([]); });
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(resumo), "Relatório");
  nomes.forEach(function (x) { XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([x[0].t.cab].concat(x[0].t.lin)), x[1]); });
  return new Blob([XLSX.write(wb, { bookType: "xlsx", type: "array" })], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}
function baixar(nome, blob) { return S.cap.downloads.save({ filename: nome, data: blob }).then(function () { aviso("Arquivo pronto: " + nome); }, function () {}); }

/* ---------- Importação, eventos e início ---------- */
function importar(file) {
  file.arrayBuffer().then(function (buf) {
    var wb = XLSX.read(buf, { type: "array", cellDates: true }), melhor = null;
    wb.SheetNames.forEach(function (n) { var g = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: null }).map(function (r) { return r.map(function (c) { return c instanceof Date ? c.toISOString().slice(0, 10) : c; }); }); var c = parseGrid(g, {}).linhas.length; if (!melhor || c > melhor.c) melhor = { g: g, c: c, P: parseGrid(g, {}) }; });
    if (!melhor || !melhor.c) throw new Error("Não encontrei Balanço Patrimonial nem DRE na planilha.");
    var emp = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
    $("#modalC").innerHTML = "<h2>Importar planilha</h2><p>" + melhor.P.linhas.filter(function (x) { return x.tipo === "conta"; }).length + " contas encontradas.</p><form data-form=\"imp\" class=\"form\"><label><span>Empresa</span><input name=\"e\" required value=\"" + esc(emp) + "\"></label><label><span>Período</span><input name=\"p\" value=\"" + esc(melhor.P.periodo) + "\"></label><div class=\"acoes\"><button class=\"btn pri\">Importar</button><button type=\"button\" class=\"btn\" data-act=\"fechar\">Cancelar</button></div></form>";
    $("#modal").hidden = false; S._grid = melhor.g;
  }).catch(function (e) { aviso(e.message, "erro"); });
}
function abrir(id) { S.aid = id; try { localStorage.setItem("aud-ultima", id); } catch (e) {} S.conta = null; montar(S.audits[id]); render(); }
function rota() { var h = (location.hash || "").slice(1); S.view = h === "relatorio" ? "relatorio" : "contas"; render(); }
document.addEventListener("click", function (e) {
  var t = e.target.closest("[data-grupo],[data-conta],[data-act]"); if (!t) return;
  if (t.dataset.grupo) { S.grupo = t.dataset.grupo; S.conta = null; S.q = ""; render(); return; }
  if (t.dataset.conta) { S.conta = t.dataset.conta; render(); if (window.innerWidth < 800) { var f = $(".ficha"); if (f) f.scrollIntoView({ block: "start" }); } return; }
  var a = t.dataset.act;
  if (a === "fechar") $("#modal").hidden = true;
  if (a === "pdf" || a === "xls") { try { var M = S.rel || relatorioAuto(); baixar(slug(S.A.meta.empresa + "-" + (S.A.meta.periodo || "")) + "-relatorio-auditoria." + (a === "pdf" ? "pdf" : "xlsx"), a === "pdf" ? gerarPdf(M) : gerarXls(M)); } catch (x) { aviso(x.message, "erro"); } }
  if (a === "matAuto") { S.A.meta.materialidade = {}; Store.set("audits/" + S.aid, S.A.meta, true); montar(S.A.meta); render(); }
});
document.addEventListener("input", function (e) { if (e.target.hasAttribute("data-q")) { S.q = e.target.value; var p = e.target.selectionStart; render(); var n = $("[data-q]"); n.focus(); try { n.setSelectionRange(p, p); } catch (x) {} } });
document.addEventListener("change", function (e) {
  var el = e.target;
  if (el.id === "selAud") { if (el.value === "__nova") { el.value = S.aid || ""; var f = document.createElement("input"); f.type = "file"; f.accept = ".xlsx,.xls"; f.onchange = function () { if (f.files[0]) importar(f.files[0]); }; f.click(); } else abrir(el.value); return; }
  if (el.dataset.act === "arquivo" && el.files[0]) { importar(el.files[0]); el.value = ""; }
});
document.addEventListener("submit", function (e) {
  var f = e.target; if (!f.dataset.form) return; e.preventDefault();
  if (f.dataset.form === "imp") { var id = slug(f.e.value + "-" + f.p.value) + "-" + uid().slice(-4), meta = { empresa: f.e.value, periodo: f.p.value, grid: JSON.stringify(S._grid), overrides: {}, materialidade: {}, criado: agora() }; Store.set("audits/" + id, meta, true); S.audits[id] = meta; $("#modal").hidden = true; location.hash = "contas"; abrir(id); aviso("Planilha importada."); }
  if (f.dataset.form === "mat") { var g = num(f.g.value); if (!g) { aviso("Informe um valor.", "erro"); return; } S.A.meta.materialidade = { global: String(g), execucao: String(g * 0.75), trivial: String(g * 0.05), justificativa: "Informada pelo auditor" }; Store.set("audits/" + S.aid, S.A.meta, true); montar(S.A.meta); render(); aviso("Materialidade aplicada."); }
});
document.addEventListener("keydown", function (e) { if (e.key === "Escape") $("#modal").hidden = true; });
window.addEventListener("hashchange", rota);
(function () {
  var c = window.claude, usar = function (n) { return c && c.use ? c.use(n).catch(function () { return null; }) : Promise.resolve(null); };
  Promise.all([usar("db"), usar("downloads")]).then(function (r) {
    Store.usar(r[0]); S.cap = { downloads: r[1] };
    if (!S.cap.downloads && !(c && c.use)) S.cap.downloads = { save: function (o) { var u = URL.createObjectURL(o.data), a = document.createElement("a"); a.href = u; a.download = o.filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); return Promise.resolve(); } };
    return Store.lista("audits");
  }).then(function (au) {
    S.audits = au || {}; var ult = null; try { ult = localStorage.getItem("aud-ultima"); } catch (e) {}
    var id = ult && S.audits[ult] ? ult : Object.keys(S.audits)[0];
    S.view = location.hash === "#relatorio" ? "relatorio" : "contas";
    if (id) abrir(id); else render();
  }).catch(function () { Store.usar(null); render(); });
})();
