/* Página inicial. Textos do protótipo (docs/prototipo.html), com a rodada final de ajustes. */
document.addEventListener("DOMContentLoaded", function () {
  var app = document.getElementById("app");
  var DOTS = { 5: "cidades com até 100 mil habitantes", 81: "cidades médias", 98: "cidades com mais de 500 mil habitantes" };

  function viz(rotulo, v) {
    return '<div class="viz-l"><span>' + rotulo + '</span><div class="bar" role="img" aria-label="' + rotulo + ': ' + v + ' por cento"><i style="width:' + v + '%"></i></div><b>' + v + '%</b></div>';
  }

  app.innerHTML = '<div class="wrap hero">' +
    '<section class="first"><div class="hero-txt"><p class="olho">Dados oficiais da rede de proteção à mulher, cidade por cidade</p>' +
    '<h1 id="pg" tabindex="-1">Toda mulher tem direito à proteção.</h1>' +
    '<p class="lead">O atendimento especializado ainda depende de onde ela mora. Onde a violência pesa, a rede de proteção é menor, e os dados oficiais sobre isso estavam espalhados. A Rede Prometida reúne esses dados, mostra a lacuna da sua cidade e monta um pedido de informação para perguntar ao órgão certo como a mulher é atendida ali e o que dá para melhorar.</p>' +
    '<p class="small">O site entrega os dados e o modelo de pedido. Quem envia é você.</p>' +
    '<ol class="faixa"><li><b>1</b> Veja a sua cidade</li><li><b>2</b> Compare com cidades do mesmo tamanho</li><li><b>3</b> Pergunte ao órgão certo</li></ol>' +
    '<div class="doors"><a class="door p" href="quem-cobra.html"><b>Ver minha cidade e perguntar ao poder público <i aria-hidden="true">→</i></b><span>Para quem pergunta e cobra: vereadoras, jornalistas, ONGs, conselhos, pesquisadoras e qualquer pessoa</span></a>' +
    '<a class="door s" href="caminho.html"><b>Preciso de orientação <i aria-hidden="true">→</i></b><span>Apoio: o caminho de atendimento. Em perigo, 190 e 180.</span></a></div>' +
    '<div class="search"><label for="q" style="margin-top:0">Ou vá direto à sua cidade</label><input id="q" type="text" autocomplete="off" placeholder="Digite o nome da cidade" aria-controls="sug"><ul class="sug" id="sug" hidden></ul></div>' +
    '<div class="small">Exemplos:</div><div class="chips" id="ex"></div>' +
    '<p class="src" style="margin-top:14px">Sem cadastro. O que você digita fica só no seu aparelho.</p></div>' +
    '<aside class="hero-viz" aria-labelledby="h-viz"><h2 id="h-viz">Cidades com delegacia da mulher</h2>' +
    viz("Até 100 mil habitantes", 5) + viz("Cidades médias", 81) + viz("Mais de 500 mil habitantes", 98) +
    '<p class="src">Fonte: Fórum Brasileiro de Segurança Pública, Retrato dos Feminicídios, dados de 2024.</p></aside></section></div>' +

    '<div class="wrap">' +
    '<section aria-labelledby="h-30"><h2 id="h-30">Entenda em 30 segundos</h2><dl class="s30">' +
    '<div class="c"><dt>O problema</dt><dd>O atendimento especializado à mulher depende de onde ela mora. Metade dos feminicídios de 2024 foi em cidades de até 100 mil habitantes, e só 5% delas têm delegacia da mulher.</dd></div>' +
    '<div class="c"><dt>O que falta</dt><dd>Os dados existem, são oficiais e públicos (IBGE, FBSP, CNJ), mas estão espalhados em bases e formatos que a sociedade não consegue ler. Ninguém vê, cidade por cidade, o que existe e o que falta.</dd></div>' +
    '<div class="c"><dt>O que o site faz</dt><dd>Reúne essas fontes e mostra, para cada um dos 5.570 municípios, a rede registrada e a comparação com cidades do mesmo porte. Depois monta o pedido de informação, com as perguntas certas para o órgão certo.</dd></div>' +
    '<div class="c"><dt>Para quem</dt><dd>Vereadora, jornalista, ONG, pesquisadora e cidadã. O site entrega os dados e o modelo de pedido. Quem envia é você, e a resposta, ou a falta dela, vira informação pública.</dd></div>' +
    '<div class="c"><dt>Se você precisa de ajuda agora</dt><dd>Ligue <a href="tel:190">190</a> (polícia) ou <a href="tel:180">180</a> (orientação, a qualquer hora).</dd></div>' +
    '<div class="c"><dt>O que o site não é</dt><dd>Não é serviço de emergência, nem canal de denúncia, nem ranking de cidades, e não guarda dados de quem usa.</dd></div></dl></section>' +

    '<section aria-labelledby="h-how"><h2 id="h-how">Como funciona</h2><p class="destaque">Fazer o dado público sair da planilha e virar pergunta ao órgão certo.</p><ol class="steps como">' +
    '<li><div><b>Veja a sua cidade</b>O que a fonte oficial registra, sempre com fonte e ano.</div></li>' +
    '<li><div><b>Compare</b>Com cidades do mesmo tamanho, no seu estado e no país.</div></li>' +
    '<li><div><b>Pergunte</b>Um pedido de informação pronto, pela Lei de Acesso à Informação, para o órgão certo, com perguntas e solicitações viáveis. Você revisa e envia.</div></li>' +
    '<li><div><b>Use a resposta</b>A resposta do órgão é informação pública. Vereadoras levam à Câmara, jornalistas à pauta, ONGs ao relatório. Sem resposta no prazo, cabe recurso.</div></li></ol></section>' +

    '<section aria-labelledby="h-ex"><h2 id="h-ex">Exemplo real: Camocim (CE)</h2>' +
    '<p class="small">Trechos copiados da página e do pedido de Camocim, com dados públicos do IBGE.</p>' +
    '<div class="ex"><div class="ex-b"><b>Dados da cidade</b>62.326 habitantes, 32.025 mulheres (Censo 2022). Faixa de porte: 50 a 100 mil.</div>' +
    '<div class="ex-b"><b>O que a fonte registra (MUNIC 2023, respondida pela prefeitura)</b>Delegacia da mulher: Não há, segundo a fonte. Casa-abrigo ou acolhimento: Não há, segundo a fonte. Centro de referência: Tem, segundo a fonte.</div>' +
    '<div class="ex-b"><b>Comparação com o mesmo porte</b>13,8% das cidades dessa faixa no Ceará têm delegacia da mulher (29 com informação, de 29). No Brasil, 44,7% (338 com informação, de 338).</div>' +
    '<div class="ex-b"><b>Delegacia da mulher mais próxima que consta na fonte</b>Parnaíba (PI), a cerca de 102,3 km em linha reta entre pontos de referência dos municípios. Não é o trajeto. Ligue antes de ir.</div>' +
    '<div class="ex-b"><b>Trecho do pedido gerado</b><blockquote class="ex-q">' +
    '<p><i>Contexto.</i> Segundo a fonte oficial consultada (IBGE, MUNIC 2023, respondida pela prefeitura, e Censo 2022), o município de Camocim (CE), com 62.326 habitantes, sendo 32.025 mulheres, não consta com delegacia da mulher.</p>' +
    '<p><i>Pergunta.</i> Como é feito, hoje, o atendimento de mulheres em situação de violência na delegacia que atende o município? Há agente feminina e espaço reservado?</p>' +
    '<p><i>Solicitação (peço que o órgão avalie e informe o que for viável).</i> Avaliar sala especializada ou atendimento por videoconferência com unidade especializada, onde não houver unidade no município.</p></blockquote></div></div>' +
    '<p class="cta2"><a class="btn sec" href="cidade.html?c=2302602">Ver a página de Camocim</a><a class="btn sec" href="oficio.html?c=2302602">Ver o pedido completo</a></p></section>' +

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
    '</section>' +

    '<section aria-labelledby="h-num"><h2 id="h-num">Onde a violência pesa, a rede é menor</h2>' +
    '<div class="stats tres">' +
    '<div class="stat"><b>50%</b><div>dos feminicídios de 2024 ocorreram em cidades com até 100 mil habitantes, onde vivem 41% das mulheres do país.<div class="src">FBSP, Retrato dos Feminicídios, 2024</div></div></div>' +
    '<div class="stat"><b>5%</b><div>dessas cidades têm delegacia da mulher e 3% têm casa-abrigo. Só 27,1% têm ao menos um serviço especializado.<div class="src">FBSP, 2024</div></div></div>' +
    '<div class="stat"><b>81%</b><div>das cidades médias têm delegacia da mulher. Nas cidades com mais de 500 mil habitantes, 98%.<div class="src">FBSP, 2024</div></div></div>' +
    '</div>' +
    '<h3 style="margin-top:18px">Feminicídios por 100 mil mulheres</h3>' +
    '<div class="rate"><span>Pequenas</span><div class="bar" role="img" aria-label="1,7 por 100 mil nas cidades pequenas"><i style="width:100%"></i></div><b>1,7</b></div>' +
    '<div class="rate"><span>Médias</span><div class="bar" role="img" aria-label="1,2 por 100 mil nas cidades médias"><i style="width:71%"></i></div><b>1,2</b></div>' +
    '<div class="rate"><span>Grandes</span><div class="bar" role="img" aria-label="1,1 por 100 mil nas cidades grandes"><i style="width:65%"></i></div><b>1,1</b></div>' +
    '<p class="src">FBSP, 2024. Taxas em cidades pequenas variam muito de um ano para outro.</p>' +
    '<p class="small" style="margin-top:10px">O site não afirma que uma coisa causa a outra. Mostra que a rede é desigual justamente onde a violência pesa mais.</p></section>' +

    '<section aria-labelledby="h-chart"><h2 id="h-chart">Delegacia da mulher por porte, segundo as prefeituras</h2>' +
    '<div id="chart" aria-live="polite"><p class="src">Carregando o gráfico.</p></div></section>' +

    '<section aria-labelledby="h-real"><h2 id="h-real">A lei prevê. A realidade ainda não chegou.</h2>' +
    '<div class="stats duas">' +
    '<div class="stat"><b>22%</b><div>das delegacias exclusivas da mulher informaram funcionar 24 horas (62 de 282), apesar de a lei exigir.<div class="src">Ministério da Justiça, 10º Diagnóstico, ano-base 2025</div></div></div>' +
    '<div class="stat"><b>90%</b><div>dos pedidos de medida protetiva são analisados em até dois dias, e 53% das decisões saem no mesmo dia do ajuizamento. O tempo médio caiu de cerca de 14 dias em 2020 para cerca de 3 dias em 2026.<div class="src">CNJ, 19/05/2026</div></div></div>' +
    '</div>' +
    '<p class="small">A Justiça acelerou. A pergunta é se a porta de entrada, a delegacia e a rede local, chega a todas as cidades.</p></section>' +

    '<section aria-labelledby="h-q"><p class="quote" id="h-q">Se a proteção é um direito de todas, por que o atendimento especializado depende de onde você mora?</p>' +
    '<div class="law" style="margin-top:22px"><b>O que a lei prevê.</b> A Lei 14.541/2023 manda as delegacias da mulher funcionarem 24 horas, inclusive em fins de semana e feriados. Onde não há delegacia da mulher, a delegacia existente deve priorizar o atendimento por agente feminina. A lei não exige uma delegacia da mulher em cada município.</div></section>' +

    '<section aria-labelledby="h-alt"><h2 id="h-alt">Nem toda cidade precisa de uma delegacia nova</h2><p>Criar uma delegacia da mulher exige delegada, equipe, prédio e orçamento do Estado. Uma cidade de 15 mil habitantes dificilmente terá uma no curto prazo. Por isso o pedido pergunta também por caminhos mais viáveis:</p>' +
    RP.altRows() + '<p class="src">Toque ou clique em cada um para entender. Fontes: Lei 14.541/2023 e Caderno do Ministério da Justiça sobre as delegacias da mulher.</p></section>' +

    '<section aria-labelledby="h-quem"><h2 id="h-quem">Quem usa e como</h2>' +
    '<table class="quem"><thead><tr><th scope="col">Quem</th><th scope="col">Como usa</th></tr></thead><tbody>' +
    '<tr><th scope="row">Vereadora</th><td>Vê a lacuna da cidade e usa o pedido como base para o requerimento de informação da Câmara. Leva a resposta ao plenário.</td></tr>' +
    '<tr><th scope="row">Jornalista</th><td>Pergunta ao Estado ou à prefeitura o que a base não mostra e leva a resposta pública à pauta.</td></tr>' +
    '<tr><th scope="row">ONG ou conselho</th><td>Usa a comparação por porte e a resposta do órgão no relatório e na cobrança de articulação com o Estado.</td></tr>' +
    '<tr><th scope="row">Pesquisadora</th><td>Baixa o <a href="data/csv/municipios.csv" download>CSV dos 5.570 municípios</a> e confere o método e as fontes.</td></tr>' +
    '<tr><th scope="row">Cidadã</th><td>Consulta a cidade, vê o caminho de atendimento ou envia o pedido depois de revisar. Em perigo, 190 e 180.</td></tr></tbody></table>' +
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

  function um(v) { return RP.pct(Math.round(v * 10) / 10); }
  function barra(rotulo, r) {
    var n = r.n_municipios, p = function (x) { return x / n * 100; };
    var alt = rotulo + ", " + RP.fmt(n) + " cidades: " + RP.fmt(r.tem) + " com delegacia da mulher, " + RP.fmt(r.nao_ha) + " sem, segundo a fonte, e " + RP.fmt(r.sem_info) + " sem informação.";
    return '<div class="stk"><div class="stk-h"><b>' + rotulo + '</b><span>' + RP.fmt(n) + ' cidades</span></div>' +
      '<div class="stack" role="img" aria-label="' + alt + '"><i class="s-tem" style="width:' + p(r.tem) + '%"></i><i class="s-nao" style="width:' + p(r.nao_ha) + '%"></i><i class="s-sem" style="width:' + p(r.sem_info) + '%"></i></div>' +
      '<p class="stk-n"><span class="sw s-tem"></span>Tem: ' + RP.fmt(r.tem) + ' (' + um(p(r.tem)) + ') <span class="sw s-nao"></span>Não há: ' + RP.fmt(r.nao_ha) + ' (' + um(p(r.nao_ha)) + ') <span class="sw s-sem"></span>Sem informação: ' + RP.fmt(r.sem_info) + ' (' + um(p(r.sem_info)) + ')</p></div>';
  }

  RP.getJSON("data/resumo.json").then(function (r) {
    var a = r.ate_100_mil;
    var f = {}; r.por_faixa.forEach(function (x) { f[x.faixa] = x; });
    document.getElementById("chart").innerHTML =
      barra("Até 100 mil habitantes", a) + barra("De 100 a 500 mil", f["100k_500k"]) + barra("Mais de 500 mil", f["mais_500k"]) +
      '<p class="src">Cada barra soma 100% das cidades da faixa, e o n está ao lado do nome. Aqui contamos todas as cidades, inclusive as que não responderam. Na página de cada cidade, contamos só as que responderam; por isso lá o número é 7,2%. Fonte: IBGE, MUNIC 2023, respondida pela prefeitura, e Censo 2022 para o porte.</p>';
  }).catch(function () {
    document.getElementById("chart").innerHTML = '<p class="src">Não foi possível carregar o gráfico agora. Os números por porte estão na página de método.</p>';
  });

  document.getElementById("pg").focus({ preventScroll: true });
});
