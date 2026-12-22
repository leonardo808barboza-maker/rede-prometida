/* Gerador do pedido de acesso à informação (Lei 12.527/2011). Modelo fixo, sem IA e sem envio de dados:
   o texto é montado no navegador a partir dos dados do município. Estrutura do protótipo e da seção 7 do plano. */
document.addEventListener("DOMContentLoaded", function () {
  var app = document.getElementById("app");
  var cod = RP.param("c");
  if (!cod) { escolher(); return; }
  if (!/^\d{7}$/.test(cod)) { RP.naoEncontrada(app); return; }
  RP.municipio(cod).then(function (m) { if (!m) RP.naoEncontrada(app); else montar(m); })
    .catch(function (e) { RP.falha(app, "Os dados deste município não carregaram. " + e.message); });

  function escolher() {
    app.innerHTML = '<div class="wrap"><a class="crumb" href="index.html">Voltar ao início</a><h1 id="pg" tabindex="-1">Pedido de informação</h1>' +
      '<p class="lead">Escolha a cidade para gerar o pedido, com os dados dela.</p>' +
      '<div class="search"><label for="q" style="margin-top:0">Cidade</label><input id="q" type="text" autocomplete="off" placeholder="Digite o nome da cidade" aria-controls="sug"><ul class="sug" id="sug" hidden></ul></div></div>';
    RP.buscador(document.getElementById("q"), document.getElementById("sug"), "oficio.html");
    document.getElementById("pg").focus({ preventScroll: true });
  }

  var ESTADO = { AC: "do Acre", AL: "de Alagoas", AP: "do Amapá", AM: "do Amazonas", BA: "da Bahia", CE: "do Ceará", DF: "do Distrito Federal", ES: "do Espírito Santo", GO: "de Goiás", MA: "do Maranhão", MT: "de Mato Grosso", MS: "de Mato Grosso do Sul", MG: "de Minas Gerais", PA: "do Pará", PB: "da Paraíba", PR: "do Paraná", PE: "de Pernambuco", PI: "do Piauí", RJ: "do Rio de Janeiro", RN: "do Rio Grande do Norte", RS: "do Rio Grande do Sul", RO: "de Rondônia", RR: "de Roraima", SC: "de Santa Catarina", SP: "de São Paulo", SE: "de Sergipe", TO: "do Tocantins" };

  var PAPEL = { cidada: "Na qualidade de cidadã ou cidadão", vereador: "Na qualidade de vereador(a)", jornalista: "Na qualidade de jornalista, para fins de reportagem", ong: "Em nome de organização da sociedade civil", conselho: "Em nome de conselho municipal" };
  var WHY = {
    ssp: "Delegacia da mulher e atendimento por agente feminina são do Estado.",
    pref: "Centro de referência, abrigo e patrulha municipal são da prefeitura.",
    tj: "Juizado e prazo de medida protetiva são do Tribunal de Justiça."
  };
  var Q = {
    ssp: ["Como é feito, hoje, o atendimento de mulheres em situação de violência na delegacia que atende o município? Há agente feminina e espaço reservado?",
      "Qual é o canal oficial para a mulher registrar ocorrência e solicitar medida protetiva de urgência?",
      "Qual é o horário de funcionamento da unidade que atende o município e qual é a unidade especializada mais próxima?",
      "Há previsão de ampliar a rede no município ou na região, por exemplo com sala especializada, atendimento por videoconferência com unidade especializada ou capacitação da equipe local? Existe cronograma?"],
    pref: ["Quais serviços municipais de atendimento à mulher em situação de violência existem (centro de referência, acolhimento, patrulha, articulação com a delegacia)? Onde funcionam e em quais horários?",
      "Como a mulher é encaminhada à delegacia e à Justiça, e há acompanhamento posterior?",
      "Há convênio ou articulação com o Estado para atendimento especializado no município?",
      "Há previsão orçamentária ou plano para ampliar ou criar serviços?"],
    tj: ["Qual é o fluxo e o prazo médio de análise de pedidos de medida protetiva de urgência na comarca que atende o município?",
      "Há vara ou juizado especializado que atenda o município? Se não, qual unidade atende?",
      "Existe forma de a mulher solicitar a medida sem se deslocar à sede da comarca?",
      "Quais são os dados do tribunal sobre prazo de análise na comarca no último ano?"]
  };
  var SOL = {
    ssp: ["Divulgar de forma acessível o canal e o horário de atendimento da unidade que atende o município.",
      "Informar se há agente feminina e espaço reservado no atendimento à mulher na delegacia comum e, se não houver, avaliar sua implantação, conforme a Lei 14.541/2023.",
      "Avaliar sala especializada ou atendimento por videoconferência com unidade especializada, onde não houver unidade no município.",
      "Avaliar a capacitação da equipe local para o atendimento à mulher."],
    pref: ["Divulgar o Ligue 180 e a rede de atendimento nos serviços municipais, como saúde e assistência social.",
      "Articular com o Estado o atendimento especializado à mulher no município.",
      "Informar se há plano de centro de referência ou de atendimento regional, e como o município pode participar."],
    tj: ["Informar o prazo médio de análise de medida protetiva na comarca, com a data do dado.",
      "Informar como a mulher que mora longe da sede da comarca pode fazer o pedido.",
      "Avaliar a divulgação desse canal à população do município."]
  };

  function frase(m) {
    var s = m.rede.delegacia_mulher.status;
    if (s === "tem") return "consta com delegacia da mulher";
    if (s === "nao_ha") return "não consta com delegacia da mulher";
    return "não tem informação registrada na fonte sobre delegacia da mulher";
  }
  function orgao(m, dest) {
    var e = ESTADO[m.uf];
    return { ssp: "Secretaria de Segurança Pública " + (m.uf === "DF" ? "" : "do Estado ") + e + " e Delegacia-Geral da Polícia Civil",
      pref: "Prefeitura Municipal de " + m.nome + " (Secretaria da Mulher ou de Assistência Social)",
      tj: m.uf === "DF" ? "Tribunal de Justiça do Distrito Federal e dos Territórios" : "Tribunal de Justiça do Estado " + e }[dest];
  }

  function texto(m, role, dest) {
    var c = m.comparacao, st = m.rede.delegacia_mulher.status, art = dest === "tj" ? "Ao " : "À ";
    var ctx = "Contexto. Segundo a fonte oficial consultada (IBGE, MUNIC 2023, respondida pela prefeitura, e Censo 2022), o município de " + m.nome + " (" + m.uf + "), com " +
      RP.fmt(m.pop_total) + " habitantes, sendo " + RP.fmt(m.pop_fem) + " mulheres, " + frase(m) + ".";
    if (m.rede.delegacia_mulher.valor_fonte === "-") ctx += " (A fonte traz um traço nesse campo, que o IBGE não define; por isso o dado é tratado como sem informação.)";
    if (dest === "pref") {
      ctx += " Na mesma fonte, casa-abrigo ou acolhimento: " + RP.CHIP_CURTO[m.rede.casa_abrigo.status].toLowerCase() + "; centro de referência: " + RP.CHIP_CURTO[m.rede.centro_referencia.status].toLowerCase() + ".";
    }
    if (m.mais_proxima && st !== "tem") ctx += " O município mais próximo que consta com delegacia da mulher na fonte é " + m.mais_proxima.nome + " (" + m.mais_proxima.uf + "), a " + RP.textoDistancia(m.mais_proxima) + ", o que não é o trajeto.";
    if (c.pct_uf_porte !== null) ctx += " Entre as cidades de porte \"" + m.faixa_rotulo + "\" em " + m.uf + " (" + c.n_cidades_porte_uf + " com informação na fonte, de " + c.n_total_porte_uf + " cidades), " + RP.pct(c.pct_uf_porte) + " constam com delegacia da mulher.";
    ctx += " A Lei 14.541/2023 determina o funcionamento 24 horas das delegacias da mulher e, onde não houver, a prioridade de atendimento da mulher por agente feminina especializada.";
    return "Assunto: Pedido de informação sobre a rede de atendimento à mulher em situação de violência em " + m.nome + " (" + m.uf + ")\n\n" +
      art + orgao(m, dest) + ",\n\n" +
      PAPEL[role] + ", com base na Lei de Acesso à Informação (Lei 12.527/2011), solicito as informações abaixo.\n\n" +
      ctx + "\n\n" +
      "Perguntas:\n" + Q[dest].map(function (x, i) { return (i + 1) + ". " + x; }).join("\n") + "\n\n" +
      "Solicitações (peço que o órgão avalie e informe o que for viável):\n" + SOL[dest].map(function (x) { return "- " + x; }).join("\n") + "\n\n" +
      "Solicito resposta por escrito, no prazo do art. 11 da Lei 12.527/2011 (20 dias, prorrogáveis por mais 10 mediante justificativa). Os dados acima são oficiais, de 2022 e 2023, e podem estar desatualizados. Peço que o órgão corrija o que estiver defasado.\n\n" +
      "Atenciosamente,\n[seu nome]\n[e-mail ou telefone para resposta]\n[data]";
  }

  function montar(m) {
    document.title = "Pedido sobre " + m.nome + " (" + m.uf + ") | Rede Prometida";
    var alt = m.rede.delegacia_mulher.status !== "tem";
    app.innerHTML = '<div class="wrap"><a class="crumb" href="cidade.html?c=' + m.cod_ibge + '">Voltar para ' + RP.esc(m.nome) + '</a>' +
      '<h1 id="pg" tabindex="-1">Pedido de informação</h1>' +
      '<p class="lead">Um modelo pronto, com os dados de ' + RP.esc(m.nome) + '. Você revisa, edita e envia pelo canal do órgão.</p>' +
      '<div class="law" style="margin:12px 0"><b>Qual instrumento é este.</b> Este site gera um <b>pedido de acesso à informação</b> (Lei 12.527/2011), que qualquer pessoa pode fazer e tem prazo legal. Ofício (comunicação formal, sem prazo legal), requerimento de informação de vereador (instrumento da Câmara, com as regras do regimento local) e manifestação de ouvidoria são instrumentos diferentes. Vereadoras e vereadores podem usar este texto como base. <b>Confira o destinatário antes de enviar.</b></div>' +
      '<div class="law" style="margin:12px 0">O pedido pergunta como a mulher é atendida hoje e se existem, ou estão previstos: agente feminina e sala reservada, sala com videoconferência, capacitação da equipe e atendimento regional. Ele traz também solicitações viáveis no curto prazo e <b>não pede só</b> "criem uma delegacia".</div>' +
      (alt ? '<details class="row"><summary><span class="nm">O que pode existir no lugar de uma delegacia da mulher</span></summary><div class="more">' + RP.altRows() + '</div></details>' : '') +
      '<label for="role">Quem está pedindo?</label><select id="role"><option value="cidada">Cidadã ou cidadão</option><option value="vereador">Vereadora ou vereador</option><option value="jornalista">Jornalista</option><option value="ong">Organização da sociedade civil</option><option value="conselho">Conselho municipal</option></select>' +
      '<label for="dest">Para quem enviar?</label><select id="dest"><option value="ssp">Secretaria de Segurança Pública do estado (delegacias)</option><option value="pref">Prefeitura (serviços municipais)</option><option value="tj">Tribunal de Justiça (medidas protetivas)</option></select>' +
      '<p class="src" id="why" style="margin-top:6px"></p>' +
      '<label for="txt">Texto do pedido (você pode editar)</label><textarea id="txt"></textarea>' +
      '<div class="acts"><button class="btn" type="button" id="cp">Copiar texto</button><button class="btn sec" type="button" id="ml">Abrir no e-mail</button><button class="btn sec" type="button" id="pr">Imprimir ou salvar PDF</button><button class="btn sec" type="button" id="lk">Copiar o link do site</button></div>' +
      '<p class="src">Este texto é um modelo para revisão, não aconselhamento jurídico. O site não guarda o que você escreve. Para protocolar, procure "Acesso à Informação", "e-SIC" ou "Fala.BR" no site do órgão: estados e municípios podem ter regras e canais próprios (art. 45 da Lei 12.527/2011).</p>' +
      '<section aria-labelledby="h-af"><div class="after"><h3 id="h-af">Depois de enviar</h3><ol><li>Guarde o número de protocolo.</li><li>O órgão deve responder em até 20 dias, prorrogáveis por mais 10 com justificativa (Lei 12.527/2011, art. 11).</li><li>Se negarem ou não responderem, é possível recorrer em até 10 dias da ciência da decisão (art. 15).</li><li>Se receber a resposta, ela é informação pública. Vereadoras podem levá-la à Câmara, jornalistas à pauta e ONGs ao relatório.</li></ol></div></section>' +
      '<section aria-labelledby="h-help" style="border:0"><div class="help"><h3 id="h-help">Precisa de ajuda agora?</h3><div class="tels"><a href="tel:190" aria-label="Ligue 190, polícia"><span>Ligue <b>190</b> Polícia</span></a><a href="tel:180" aria-label="Ligue 180, Central da Mulher"><span>Ligue <b>180</b> Central da Mulher</span></a></div><p class="small" style="margin:0">Este pedido é para obter informação pública, não é um serviço de emergência.</p></div></section></div>';

    var role = document.getElementById("role"), dest = document.getElementById("dest"), txt = document.getElementById("txt"), why = document.getElementById("why");
    function preencher() { txt.value = texto(m, role.value, dest.value); why.textContent = WHY[dest.value]; }
    preencher(); role.addEventListener("change", preencher); dest.addEventListener("change", preencher);
    document.getElementById("pg").focus({ preventScroll: true });

    function copiar(valor, ok) {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(valor).then(function () { RP.toast(ok); }, function () { RP.toast("Não foi possível copiar. Selecione o texto e copie."); });
      else RP.toast("Selecione o texto e copie.");
    }
    document.getElementById("cp").addEventListener("click", function () { copiar(txt.value, "Texto copiado."); });
    document.getElementById("ml").addEventListener("click", function () {
      var s = txt.value.split("\n")[0].replace("Assunto: ", "");
      location.href = "mailto:?subject=" + encodeURIComponent(s) + "&body=" + encodeURIComponent(txt.value);
    });
    document.getElementById("pr").addEventListener("click", function () { document.getElementById("printout").textContent = txt.value; window.print(); });
    document.getElementById("lk").addEventListener("click", function () { copiar(location.origin + location.pathname.replace(/oficio\.html$/, "") + "cidade.html?c=" + m.cod_ibge, "Link copiado."); });
  }
});

