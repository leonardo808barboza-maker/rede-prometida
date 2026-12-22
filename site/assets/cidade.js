/* Raio-X do município. Textos do protótipo (docs/prototipo.html), dados de site/data. */
document.addEventListener("DOMContentLoaded", function () {
  var app = document.getElementById("app");
  var cod = RP.param("c");
  if (!cod || !/^\d{7}$/.test(cod)) { RP.naoEncontrada(app); return; }
  RP.municipio(cod).then(function (m) {
    if (!m) { RP.naoEncontrada(app); return; }
    render(m);
  }).catch(function (e) { RP.falha(app, "Os dados deste município não carregaram. " + e.message); });

  function servico(m, chave) {
    if (chave === "atend_alternativo") return { status: "sem_info", valor_fonte: null, nota: RP.SEM_PERGUNTA };
    return m.rede[chave];
  }

  function render(m) {
    var R = m.rede, st = R.delegacia_mulher.status, c = m.comparacao;
    var faixaUF = "cidades de porte \"" + m.faixa_rotulo + "\"";
    var cmpUF = c.pct_uf_porte === null ? null : RP.pct(c.pct_uf_porte);
    var frase;
    if (st === "tem") {
      frase = "Segundo a prefeitura, em 2023, o município tem delegacia da mulher." + (cmpUF ? " Entre as " + faixaUF + " em " + m.uf + ", " + cmpUF + " também têm." : "");
    } else if (st === "nao_ha") {
      frase = "Segundo a prefeitura, em 2023, o município não tem delegacia da mulher." + (cmpUF ? " Entre as " + faixaUF + " em " + m.uf + ", " + cmpUF + " têm." : "") +
        " Isso não prova que a mulher fique sem atendimento: ela pode ser atendida na delegacia comum ou em outra cidade.";
    } else {
      frase = "A fonte oficial não traz informação sobre delegacia da mulher neste município. Isso não significa que não exista.";
    }

    var PERGUNTADOS = { delegacia_mulher: 1, casa_abrigo: 1, centro_referencia: 1 };
    var rows = RP.ROWS.filter(function (r) { return PERGUNTADOS[r[0]]; }).map(function (r) {
      var s = servico(m, r[0]), chip = RP.CHIP[s.status];
      var nota = s.nota ? '<div class="nota">' + RP.esc(s.nota) + '</div>' : "";
      var fonte = s.status === "sem_info" && !s.valor_fonte && s.nota === RP.SEM_PERGUNTA ? "Fonte: não consta na MUNIC 2023" : "IBGE, MUNIC 2023, respondida pela prefeitura";
      return '<details class="row"' + (s.nota && r[0] === "delegacia_mulher" ? " open" : "") + '><summary><span class="nm">' + r[1] + '</span><span class="chip ' + chip[1] + '">' + chip[0] + '</span><span class="sr">' + fonte + '</span></summary><div class="more">' + r[2] + nota + '</div></details>';
    }).join("");

    var prox = (m.mais_proxima && st !== "tem")
      ? '<section aria-labelledby="h-near"><h2 id="h-near">Delegacia da mulher mais próxima</h2><div class="resume"><b>' + RP.esc(m.mais_proxima.nome) + ' (' + m.mais_proxima.uf + ')</b>, a ' +
        RP.textoDistancia(m.mais_proxima) + '.<div class="src" style="margin-top:8px">Município mais próximo que consta com delegacia da mulher na fonte. Não é o trajeto. Ligue antes de ir: horário e dados podem estar desatualizados.</div></div></section>' : "";

    var alt = st !== "tem" ? '<section aria-labelledby="h-alt"><h2 id="h-alt">O que pode existir no lugar de uma delegacia da mulher</h2>' + RP.altRows() +
      '<p class="src">O pedido de informação pergunta por cada um desses caminhos.</p></section>' : "";

    var lei = st === "tem"
      ? "A delegacia da mulher deve funcionar 24 horas, inclusive em fins de semana e feriados (Lei 14.541/2023). Confirme por telefone o horário de funcionamento."
      : "Onde não há delegacia da mulher, a delegacia existente deve priorizar o atendimento da mulher por agente feminina especializada (Lei 14.541/2023). Qualquer delegacia pode registrar ocorrência.";

    var cmpBlock;
    if (c.pct_uf_porte === null) {
      cmpBlock = '<div class="estado" style="margin:0"><b>Sem comparação no estado.</b> Nenhuma cidade desta faixa em ' + m.uf + ' tem informação na fonte.</div>';
    } else {
      cmpBlock = '<div class="lb"><span>Em ' + m.uf + ' (' + RP.fmt(c.n_cidades_porte_uf) + ' cidades com informação, de ' + RP.fmt(c.n_total_porte_uf) + ')</span><b>' + RP.pct(c.pct_uf_porte) + '</b></div>' +
        '<div class="bar" role="img" aria-label="' + RP.pct(c.pct_uf_porte) + ' das cidades do mesmo porte em ' + m.uf + ' têm delegacia da mulher"><i style="width:' + c.pct_uf_porte + '%"></i></div>';
    }
    cmpBlock += '<div class="lb" style="margin-top:12px"><span>Brasil (' + RP.fmt(c.n_cidades_porte_brasil) + ' cidades com informação, de ' + RP.fmt(c.n_total_porte_brasil) + ')</span><b>' + RP.pct(c.pct_brasil_porte) + '</b></div>' +
      '<div class="bar" role="img" aria-label="' + RP.pct(c.pct_brasil_porte) + ' no Brasil"><i style="width:' + c.pct_brasil_porte + '%"></i></div>';

    document.title = m.nome + " (" + m.uf + ") | Rede Prometida";
    app.innerHTML = '<div class="wrap"><a class="crumb" href="index.html">Voltar ao início</a>' +
      '<h1 id="pg" tabindex="-1">' + RP.esc(m.nome) + ', ' + m.uf + '</h1>' +
      '<div class="meta"><span>' + RP.fmt(m.pop_total) + ' habitantes</span><span>' + RP.fmt(m.pop_fem) + ' mulheres (Censo 2022)</span><span>Faixa: ' + m.faixa_rotulo + '</span></div>' +
      '<p class="selo">Cobertura da fonte: ' + m.cobertura.com_informacao + ' de ' + m.cobertura.de + ' serviços com informação</p>' +
      '<p class="src" style="margin:6px 0 0">Entram na conta só os serviços que a MUNIC 2023 pergunta: delegacia da mulher, casa-abrigo ou acolhimento e centro de referência. Atendimento alternativo, patrulha e juizado ficam de fora, porque a fonte não pergunta sobre eles. A conta mostra quantos têm resposta, não quantos existem na cidade.</p>' +
      '<div class="colunas"><div class="col-a">' +
      '<div class="resume">' + frase + '</div>' +
      '<p style="margin:12px 0 0"><a class="btn sec full" href="caminho.html?c=' + m.cod_ibge + '">Ver o caminho de atendimento aqui</a></p>' +
      '<section style="border:0;padding-top:26px"><h2>O que a fonte registra</h2>' + rows +
      '<p class="src">Toque ou clique em cada item para entender o que é. Quem responde à MUNIC é a prefeitura, e a delegacia da mulher é do Estado. Ausência na base não prova ausência na cidade. Um serviço pode estar em outra cidade e atender a região.</p>' +
      '<p class="src"><b>Fora desta lista:</b> atendimento especializado alternativo, patrulha Maria da Penha e juizado ou vara especializada. A MUNIC 2023 não pergunta sobre eles, então o site não tem informação e não mostra uma linha para cada um. Isso não quer dizer que não existam: o pedido de informação pergunta por eles.</p></section>' +
      '</div><div class="col-b">' +
      '<section aria-labelledby="h-cmp"><h2 id="h-cmp">Comparação com cidades do mesmo tamanho</h2><div class="cmp">' + cmpBlock + '</div>' +
      '<p class="src" style="margin-top:8px">Percentual de cidades da faixa "' + m.faixa_rotulo + '" com delegacia da mulher, só entre as que têm informação na fonte (Tem ou Não há). Quem está "sem informação" não entra na conta. Fonte: IBGE, MUNIC 2023 e Censo 2022. Não é ranking.</p></section>' +
      prox + alt +
      '<section aria-labelledby="h-lei"><h2 id="h-lei">O que a lei prevê aqui</h2><div class="law">' + lei + '</div></section>' +
      '<section aria-labelledby="h-help"><div class="help"><h3 id="h-help">Precisa de ajuda agora?</h3><div class="tels"><a href="tel:190" aria-label="Ligue 190, polícia"><span>Ligue <b>190</b> Polícia</span></a><a href="tel:180" aria-label="Ligue 180, Central da Mulher"><span>Ligue <b>180</b> Central da Mulher</span></a></div><p class="small" style="margin:0">Em perigo, ligue 190. O 180 orienta e encaminha, a qualquer hora. Ligue antes de ir a qualquer serviço: os dados do site podem estar desatualizados (IBGE, MUNIC 2023).</p></div></section>' +
      '<section aria-labelledby="h-out" style="border:0"><h2 id="h-out">Levar com você</h2><p>Mande esta página para a vereadora, o vereador ou o jornalista da sua cidade.</p><div class="cta2"><button class="btn sec" type="button" id="share">Copiar link</button><button class="btn sec" type="button" id="ficha">Imprimir ficha</button><button class="btn sec" type="button" id="csv">Baixar dados (CSV)</button></div></section></div></div><div style="height:12px"></div></div>' +
      '<div class="cta noprint"><div class="wrap"><a class="btn full" href="oficio.html?c=' + m.cod_ibge + '">Pergunte ao órgão</a></div></div>';
    document.getElementById("pg").focus({ preventScroll: true });
    ligar(m);
  }

  function ligar(m) {
    document.getElementById("share").addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(location.href).then(function () { RP.toast("Link copiado."); }, function () { RP.toast("Não foi possível copiar. Copie o endereço da barra do navegador."); });
      } else RP.toast("Copie o endereço da barra do navegador.");
    });
    document.getElementById("csv").addEventListener("click", function () {
      var q = function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; };
      var L = ["cod_ibge,municipio,uf,servico,status,valor_na_fonte,fonte,ano"];
      RP.ROWS.forEach(function (r) {
        var s = servico(m, r[0]);
        L.push([m.cod_ibge, q(m.nome), m.uf, q(r[1]), q(RP.CHIP_CURTO[s.status]), q(s.valor_fonte || ""), q("IBGE, MUNIC 2023"), 2023].join(","));
      });
      var b = new Blob(["\ufeff" + L.join("\n")], { type: "text/csv;charset=utf-8" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(b);
      a.download = "rede-prometida-" + m.cod_ibge + ".csv"; document.body.appendChild(a); a.click(); a.remove();
      RP.toast("Planilha gerada no seu aparelho. Nada foi enviado.");
    });
    document.getElementById("ficha").addEventListener("click", function () {
      var c = m.comparacao;
      var s = m.nome + " (" + m.uf + ")\n" + RP.fmt(m.pop_total) + " habitantes, " + RP.fmt(m.pop_fem) + " mulheres (Censo 2022). Faixa: " + m.faixa_rotulo + ".\n" +
        "Cobertura da fonte: " + m.cobertura.com_informacao + " de " + m.cobertura.de + " serviços com informação (delegacia da mulher, casa-abrigo ou acolhimento e centro de referência, os que a MUNIC 2023 pergunta).\n\n";
      RP.ROWS.forEach(function (r) { s += r[1] + ": " + RP.CHIP_CURTO[servico(m, r[0]).status] + " (IBGE, MUNIC 2023)\n"; });
      if (m.mais_proxima && m.rede.delegacia_mulher.status !== "tem") s += "\nDelegacia da mulher mais próxima que consta na fonte: " + m.mais_proxima.nome + " (" + m.mais_proxima.uf + "), " + RP.textoDistancia(m.mais_proxima) + ". Não é o trajeto.\n";
      s += "\nEntre as cidades da faixa \"" + m.faixa_rotulo + "\" com informação na fonte, " + (c.pct_uf_porte === null ? "sem dado no estado" : RP.pct(c.pct_uf_porte) + " em " + m.uf + " têm delegacia da mulher") + ". No Brasil, " + RP.pct(c.pct_brasil_porte) + ".\n\n" +
        "Em perigo, 190. Orientação, 180. Os dados podem estar desatualizados: ligue antes de ir.";
      document.getElementById("printout").textContent = s; window.print();
    });
  }
});
