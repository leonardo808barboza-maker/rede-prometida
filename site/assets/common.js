/* Rede Prometida: utilitários comuns. Sem requisições a terceiros: só lê arquivos do próprio site. */
var RP = (function () {
  var LOGO = '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><g stroke="#4B2A7B" stroke-width="2" stroke-linecap="round"><path d="M8 12L20 8L32 14M8 12L12 28M20 8L22 22M32 14L22 22M12 28L22 22M22 22L30 32"/></g><g fill="#4B2A7B"><circle cx="8" cy="12" r="4"/><circle cx="20" cy="8" r="4"/><circle cx="32" cy="14" r="4"/><circle cx="22" cy="22" r="4"/></g><g fill="#F6F1E9" stroke="#4B2A7B" stroke-width="2"><circle cx="12" cy="28" r="3.5"/><circle cx="30" cy="32" r="3.5"/></g></svg>';

  var CHIP = {
    tem: ["Tem, segundo a fonte", "ok"],
    nao_ha: ["Não há, segundo a fonte", "no"],
    sem_info: ["Sem informação", "na"]
  };
  var CHIP_CURTO = { tem: "Tem (segundo a fonte)", nao_ha: "Não há segundo a fonte", sem_info: "Sem informação" };

  var ROWS = [
    ["delegacia_mulher", "Delegacia da mulher", "Unidade da Polícia Civil especializada em atender mulheres em situação de violência. É equipamento do Estado, não da prefeitura."],
    ["atend_alternativo", "Atendimento especializado alternativo", "Sala reservada ou atendimento por videoconferência com uma unidade especializada, dentro de uma delegacia comum. O nome muda de estado para estado."],
    ["casa_abrigo", "Casa-abrigo ou acolhimento", "Moradia sigilosa e temporária para mulheres sob risco grave. Pode ser regional: uma casa pode atender várias cidades."],
    ["centro_referencia", "Centro de referência", "Serviço que oferece acolhimento, orientação jurídica e apoio psicossocial. O enunciado da pergunta da MUNIC não deixa totalmente claro se o serviço é municipal ou estadual."],
    ["patrulha", "Patrulha Maria da Penha", "Equipe que acompanha mulheres que já têm medida protetiva."],
    ["juizado", "Juizado ou vara especializada", "Unidade do Tribunal de Justiça que julga casos de violência doméstica e decide sobre medidas protetivas."]
  ];
  var SEM_PERGUNTA = "A MUNIC 2023 não pergunta sobre este serviço.";

  var ALT = [
    ["Agente feminina e sala reservada na delegacia comum", "É o que a Lei 14.541/2023 manda priorizar onde não há delegacia da mulher: a mulher é atendida por agente feminina especializada, em espaço reservado."],
    ["Sala especializada com videoconferência", "A delegacia comum de plantão liga a mulher, por vídeo, a uma equipe especializada. Atendimento virtual não substitui o acolhimento presencial adequado, mas pode ser um passo."],
    ["Capacitação obrigatória da equipe local", "Treinamento de quem atende na primeira porta, para acolher sem culpabilizar e orientar sobre a medida protetiva."],
    ["Atendimento regional", "Uma unidade pode atender várias cidades. Por isso a ausência na base não prova que a mulher fique sem atendimento, e o pedido pergunta qual unidade atende o município."]
  ];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function norm(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function fmt(n) { return Number(n).toLocaleString("pt-BR"); }
  function pct(n) { return String(n).replace(".", ",") + "%"; }
  function km(n) { return Number(n).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
  function altRows() {
    return ALT.map(function (r) { return '<details class="row"><summary><span class="nm">' + r[0] + '</span></summary><div class="more">' + r[1] + '</div></details>'; }).join("");
  }

  var toastEl, toastT;
  function toast(t) {
    if (!toastEl) return;
    toastEl.textContent = t; toastEl.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 3200);
  }

  function shell() {
    var b = document.body;
    var topo = '<div class="sos noprint" role="region" aria-label="Ajuda imediata"><div class="wrap">' +
      '<span class="lbl">Em perigo agora? Ligue:</span>' +
      '<a class="tel p190" href="tel:190" aria-label="Ligar 190, polícia"><b>190</b> Polícia</a>' +
      '<a class="tel" href="tel:180" aria-label="Ligar 180, central de atendimento à mulher"><b>180</b> Central da Mulher</a>' +
      '<button type="button" id="quick">Sair rápido</button></div></div>' +
      '<div class="wrap brand-wrap noprint"><header class="brand"><a href="index.html" aria-label="Rede Prometida, página inicial">' + LOGO + 'Rede Prometida</a></header></div>';
    var skip = b.querySelector(".skip");
    skip.insertAdjacentHTML("afterend", topo);
    b.insertAdjacentHTML("beforeend",
      '<div id="printout" aria-hidden="true"></div><div id="toast" role="status" aria-live="polite" aria-atomic="true"></div>' +
      '<footer class="noprint"><div class="wrap">' +
      '<p><b>Rede Prometida.</b> Transparência e orientação, não serviço de emergência. Em perigo, 190. Para orientação, 180.</p>' +
      '<p>Os dados podem estar desatualizados. Ligue antes de ir.</p>' +
      '<p>Este site não tem login, não usa cookies de rastreio e não envia o que você digita a nenhum servidor. A hospedagem pode registrar acessos técnicos, como o endereço de IP.</p>' +
      '<p><a href="metodologia.html">Método, fontes e limites</a> · <a href="quem-cobra.html">Para quem pergunta e cobra</a> · <a href="https://github.com/leonardo808barboza-maker/rede-prometida" rel="noopener noreferrer">Código e dados abertos</a></p>' +
      '<p>Projeto individual do Hackathon de Natal da Papo de Dev RJ, tema Segurança Pública. Leonardo do Nascimento Barboza</p>' +
      '<p>Desenvolvido com apoio do Claude (Anthropic).</p>' +
      '</div></footer>');
    toastEl = document.getElementById("toast");
    document.getElementById("quick").addEventListener("click", sairRapido);
    var n = 0, t = null;
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { n++; clearTimeout(t); t = setTimeout(function () { n = 0; }, 900); if (n >= 3) { n = 0; sairRapido(); } }
    });
  }

  // Leva a um site neutro e troca a entrada atual do histórico. Não apaga o histórico do navegador.
  function sairRapido() { location.replace("https://www.google.com.br/"); }

  function getJSON(caminho) {
    return fetch(caminho, { credentials: "omit" }).then(function (r) {
      if (!r.ok) throw new Error(caminho + " " + r.status);
      return r.json();
    });
  }
  var _idx;
  function indice() { return _idx || (_idx = getJSON("data/index.json")); }
  function municipio(cod) {
    return indice().then(function (idx) {
      var linha = null;
      for (var i = 0; i < idx.length; i++) { if (String(idx[i][0]) === String(cod)) { linha = idx[i]; break; } }
      if (!linha) return null;
      return getJSON("data/uf/" + linha[2] + ".json").then(function (u) { return u.municipios[String(cod)] || null; });
    });
  }

  function falha(app, msg) {
    app.innerHTML = '<div class="wrap"><div class="estado" role="alert"><h2>Não foi possível carregar os dados</h2><p>' + esc(msg || "Tente de novo em alguns instantes.") +
      '</p><p>Em perigo agora, ligue <a href="tel:190">190</a>. Para orientação, <a href="tel:180">Ligue 180</a>.</p><p><a href="index.html">Voltar ao início</a></p></div></div>';
  }
  function naoEncontrada(app) {
    app.innerHTML = '<div class="wrap"><div class="estado"><h2>Cidade não encontrada</h2><p>Não achamos esse município. Confira a grafia ou escolha outra cidade pela busca.</p>' +
      '<p><a class="btn" href="index.html">Buscar outra cidade</a></p></div></div>';
  }

  // Busca por nome. onPick recebe [cod, nome, uf].
  function buscador(input, lista, destino) {
    function ir(x) { location.href = destino + "?c=" + x[0]; }
    function atualizar() {
      var v = norm(input.value.trim());
      lista.innerHTML = "";
      if (v.length < 2) { lista.hidden = true; return; }
      indice().then(function (idx) {
        var r = idx.filter(function (x) { return norm(x[1]).indexOf(v) > -1; });
        r.sort(function (a, b) { return (norm(a[1]).indexOf(v) === 0 ? 0 : 1) - (norm(b[1]).indexOf(v) === 0 ? 0 : 1); });
        r = r.slice(0, 8);
        if (!r.length) { lista.innerHTML = '<li><button type="button" disabled>Nenhuma cidade encontrada. Confira a grafia.</button></li>'; lista.hidden = false; return; }
        r.forEach(function (x) {
          var li = document.createElement("li"), b = document.createElement("button");
          b.type = "button";
          var a = document.createElement("span"); a.textContent = x[1];
          var u = document.createElement("span"); u.className = "uf"; u.textContent = x[2];
          b.appendChild(a); b.appendChild(u);
          b.addEventListener("click", function () { ir(x); });
          li.appendChild(b); lista.appendChild(li);
        });
        lista.hidden = false;
      }).catch(function () {
        lista.innerHTML = '<li><button type="button" disabled>Não foi possível carregar a lista de cidades.</button></li>'; lista.hidden = false;
      });
    }
    input.addEventListener("input", atualizar);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { var b = lista.querySelector("button:not([disabled])"); if (b) b.click(); }
    });
  }

  function param(nome) { var m = new RegExp("[?&]" + nome + "=([^&]*)").exec(location.search); return m ? decodeURIComponent(m[1]) : null; }

  // Texto da distância: sempre "pontos de referência", nunca "sedes", e nunca como rota.
  function textoDistancia(p) {
    return "cerca de " + km(p.km) + " km em linha reta entre pontos de referência dos municípios";
  }

  document.addEventListener("DOMContentLoaded", shell);

  return { CHIP: CHIP, CHIP_CURTO: CHIP_CURTO, ROWS: ROWS, ALT: ALT, SEM_PERGUNTA: SEM_PERGUNTA, esc: esc, norm: norm, fmt: fmt, pct: pct, km: km,
    altRows: altRows, toast: toast, getJSON: getJSON, indice: indice, municipio: municipio, falha: falha, naoEncontrada: naoEncontrada,
    buscador: buscador, param: param, textoDistancia: textoDistancia, LOGO: LOGO };
})();
