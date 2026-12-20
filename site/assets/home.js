/* Página inicial. Textos do protótipo (docs/prototipo.html). */
document.addEventListener("DOMContentLoaded", function () {
  var app = document.getElementById("app");
  var DOTS = { 5: "cidades com até 100 mil habitantes", 81: "cidades médias", 98: "cidades com mais de 500 mil habitantes" };

  app.innerHTML = '<div class="wrap">' +
    '<section class="first"><h1 id="pg" tabindex="-1">Toda mulher tem direito à proteção. O atendimento especializado ainda depende de onde ela mora.</h1>' +
    '<p class="lead">Veja o que a fonte oficial registra na rede de proteção à mulher da sua cidade, compare com cidades do mesmo tamanho e pergunte ao órgão certo o que está sendo feito.</p>' +
    '<div class="doors"><a class="door p" href="caminho.html"><b>Preciso de orientação</b><span>Veja o caminho de atendimento na sua cidade, em passos simples.</span></a>' +
    '<a class="door" href="quem-cobra.html"><b>Quero perguntar ao poder público</b><span>Para vereadoras, jornalistas, ONGs e conselhos.</span></a></div>' +
    '<div class="search"><label for="q" style="margin-top:0">Ou vá direto à sua cidade</label><input id="q" type="text" autocomplete="off" placeholder="Digite o nome da cidade" aria-controls="sug"><ul class="sug" id="sug" hidden></ul></div>' +
    '<div class="small">Ou veja um exemplo:</div><div class="chips" id="ex"></div>' +
    '<p class="src" style="margin-top:14px">Sem cadastro. O que você digita fica só no seu aparelho.</p></section>' +

    '<section aria-labelledby="h-prob"><h2 id="h-prob">O tamanho do problema</h2>' +
    '<div class="duo"><div><b>1.568</b>feminicídios no Brasil em 2025, alta de 14,5% desde 2021.<div class="src">FBSP</div></div>' +
    '<div><b>+950 mil</b>medidas protetivas de urgência foram apreciadas pelo Judiciário em 2025.<div class="src">CNJ, 11/05/2026</div></div></div>' +
    '<p>Em 2025, o Judiciário apreciou mais de 950 mil medidas protetivas. O feminicídio é o fim de uma história. A pergunta é o que a rede de proteção faz antes dele.</p></section>' +

    '<section aria-labelledby="h-cont"><h2 id="h-cont">Em cada 100 cidades, quantas têm delegacia da mulher?</h2>' +
    '<div class="seg" id="seg" role="group" aria-label="Tamanho da cidade">' +
    '<button type="button" class="pill" data-n="5" aria-pressed="true">Até 100 mil hab.</button>' +
    '<button type="button" class="pill" data-n="81" aria-pressed="false">Médias</button>' +
    '<button type="button" class="pill" data-n="98" aria-pressed="false">Mais de 500 mil</button></div>' +
    '<div class="grid" id="dots" aria-hidden="true"></div>' +
    '<div class="big" id="big" aria-live="polite" aria-atomic="true">5<span> de 100</span></div>' +
    '<p id="dotcap" style="margin-top:8px"></p>' +
    '<p class="src">Fonte: Fórum Brasileiro de Segurança Pública, Retrato dos Feminicídios, dados de 2024. As faixas de porte seguem o relatório.</p>' +
    '<p class="src" id="base-propria"></p></section>' +

    '<section aria-labelledby="h-num"><h2 id="h-num">Onde a violência pesa, a rede é menor</h2>' +
    '<div class="stat"><b>50%</b><div>dos feminicídios de 2024 ocorreram em cidades com até 100 mil habitantes, onde vivem 41% das mulheres do país.<div class="src">FBSP, Retrato dos Feminicídios, 2024</div></div></div>' +
    '<div class="stat"><b>5%</b><div>dessas cidades têm delegacia da mulher e 3% têm casa-abrigo. Só 27,1% têm ao menos um serviço especializado.<div class="src">FBSP, 2024</div></div></div>' +
    '<div class="stat"><b>81%</b><div>das cidades médias têm delegacia da mulher. Nas cidades com mais de 500 mil habitantes, 98%.<div class="src">FBSP, 2024</div></div></div>' +
    '<h3 style="margin-top:18px">Feminicídios por 100 mil mulheres</h3>' +
    '<div class="rate"><span>Pequenas</span><div class="bar" role="img" aria-label="1,7 por 100 mil nas cidades pequenas"><i style="width:100%"></i></div><b>1,7</b></div>' +
    '<div class="rate"><span>Médias</span><div class="bar" role="img" aria-label="1,2 por 100 mil nas cidades médias"><i style="width:71%"></i></div><b>1,2</b></div>' +
    '<div class="rate"><span>Grandes</span><div class="bar" role="img" aria-label="1,1 por 100 mil nas cidades grandes"><i style="width:65%"></i></div><b>1,1</b></div>' +
    '<p class="src">FBSP, 2024. Taxas em cidades pequenas variam muito de um ano para outro.</p>' +
    '<p class="small" style="margin-top:10px">O site não afirma que uma coisa causa a outra. Mostra que a rede é desigual justamente onde a violência pesa mais.</p></section>' +

    '<section aria-labelledby="h-real"><h2 id="h-real">A lei prevê. A realidade ainda não chegou.</h2>' +
    '<div class="stat"><b>22%</b><div>das delegacias exclusivas da mulher informaram funcionar 24 horas (62 de 282), apesar de a lei exigir.<div class="src">Ministério da Justiça, 10º Diagnóstico, ano-base 2025</div></div></div>' +
    '<div class="stat"><b>90%</b><div>dos pedidos de medida protetiva são analisados em até dois dias, e 53% das decisões saem no mesmo dia do ajuizamento. O tempo médio caiu de cerca de 14 dias em 2020 para cerca de 3 dias em 2026.<div class="src">CNJ, 19/05/2026</div></div></div>' +
    '<p class="small">A Justiça acelerou. A pergunta é se a porta de entrada, a delegacia e a rede local, chega a todas as cidades.</p></section>' +

    '<section aria-labelledby="h-q"><p class="quote" id="h-q">Se a proteção é um direito de todas, por que o atendimento especializado depende de onde você mora?</p>' +
    '<div class="law" style="margin-top:22px"><b>O que a lei prevê.</b> A Lei 14.541/2023 manda as delegacias da mulher funcionarem 24 horas, inclusive em fins de semana e feriados. Onde não há delegacia da mulher, a delegacia existente deve priorizar o atendimento por agente feminina. A lei não exige uma delegacia da mulher em cada município.</div></section>' +

    '<section aria-labelledby="h-alt"><h2 id="h-alt">Nem toda cidade precisa de uma delegacia nova</h2><p>Criar uma delegacia da mulher exige delegada, equipe, prédio e orçamento do Estado. Uma cidade de 15 mil habitantes dificilmente terá uma no curto prazo. Por isso o pedido pergunta também por caminhos mais viáveis:</p>' +
    RP.altRows() + '<p class="src">Toque para entender cada um. Fontes: Lei 14.541/2023 e Caderno do Ministério da Justiça sobre as delegacias da mulher.</p></section>' +

    '<section aria-labelledby="h-how"><h2 id="h-how">Como funciona</h2><ol class="steps">' +
    '<li><div><b>Veja a sua cidade</b>O que a fonte oficial registra, sempre com fonte e ano.</div></li>' +
    '<li><div><b>Compare</b>Com cidades do mesmo tamanho, no seu estado e no país.</div></li>' +
    '<li><div><b>Pergunte</b>Um pedido de informação pronto, para o órgão certo, com perguntas e solicitações viáveis. Você revisa e envia.</div></li>' +
    '<li><div><b>Use a resposta</b>A resposta do órgão é informação pública. Vereadoras levam à Câmara, jornalistas à pauta, ONGs ao relatório. Sem resposta no prazo, cabe recurso.</div></li></ol></section>' +

    '<section aria-labelledby="h-not"><h2 id="h-not">O que este site não faz</h2>' +
    '<ul class="nots"><li>Não recebe relato de vítima nem guarda dados de quem usa.</li><li>Não é guia de emergência. Em perigo, ligue 190.</li><li>Não afirma que delegacia reduz crime.</li><li>Não diz que uma cidade é segura ou perigosa, nem faz ranking.</li></ul>' +
    '<p style="margin-top:14px"><a href="metodologia.html">Ver método, fontes e limites</a></p></section></div>';

  // 100 bolinhas
  var g = document.getElementById("dots"), h = "";
  for (var i = 0; i < 100; i++) h += '<span class="d" style="--i:' + i + '"></span>';
  g.innerHTML = h;
  function setDots(n, animar) {
    var ds = g.children, k;
    for (k = 0; k < 100; k++) ds[k].classList.remove("on");
    function go() { for (var j = 0; j < n; j++) ds[j].classList.add("on"); }
    if (animar) requestAnimationFrame(function () { requestAnimationFrame(go); }); else go();
    document.getElementById("big").innerHTML = n + '<span> de 100</span>';
    document.getElementById("dotcap").textContent = "Em cada 100 " + DOTS[n] + ", " + n + " têm delegacia da mulher.";
  }
  setDots(5, true);
  document.getElementById("seg").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var bs = this.querySelectorAll("button");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", "false");
    b.setAttribute("aria-pressed", "true"); setDots(parseInt(b.getAttribute("data-n"), 10), true);
  });

  RP.buscador(document.getElementById("q"), document.getElementById("sug"), "cidade.html");

  RP.getJSON("data/vitrine.json").then(function (v) {
    document.getElementById("ex").innerHTML = v.map(function (x) {
      return '<a class="pill" href="cidade.html?c=' + x.cod_ibge + '">' + RP.esc(x.nome) + ' (' + x.uf + ')</a>';
    }).join("");
  }).catch(function () { /* exemplos são opcionais */ });

  RP.getJSON("data/resumo.json").then(function (r) {
    var a = r.ate_100_mil;
    document.getElementById("base-propria").textContent =
      "Na base usada por este site (IBGE, MUNIC 2023): pelo menos " + RP.fmt(a.tem) + " de " + RP.fmt(a.n_municipios) +
      " cidades até 100 mil informaram ter delegacia da mulher, segundo a prefeitura em 2023 (" + RP.pct(a.pct_se_sem_info_contasse_como_nao_ha) +
      "). " + RP.fmt(a.nao_ha) + " informaram que não têm e " + RP.fmt(a.sem_info) + " não informaram. Os números das bolinhas são do FBSP.";
  }).catch(function () { });

  document.getElementById("pg").focus({ preventScroll: true });
});
