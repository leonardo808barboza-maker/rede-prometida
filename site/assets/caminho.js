/* O Caminho. Só passos com respaldo no Guia prático do Ligue 180 (Ministério das Mulheres, acesso em 20/12/2026) e na Lei 14.541/2023. */
document.addEventListener("DOMContentLoaded", function () {
  var app = document.getElementById("app");
  var cod = RP.param("c");

  function corpo(cidadeHtml) {
    return '<div class="wrap"><a class="crumb" href="index.html">Voltar ao início</a>' +
      '<h1 id="pg" tabindex="-1">O caminho de atendimento</h1>' +
      '<p class="lead">Passos simples para quem precisa de orientação. Em perigo agora, ligue 190.</p>' +
      '<div class="help" style="margin:14px 0"><h3>Comece por aqui</h3><div class="tels"><a href="tel:190">Ligar 190</a><a href="tel:180">Ligar 180</a></div><p class="small" style="margin:0">190 é a polícia. O 180 orienta e encaminha, a qualquer hora.</p></div>' +
      cidadeHtml +
      '<section aria-labelledby="h-pas"><h2 id="h-pas">Passo a passo</h2><ol class="steps">' +
      '<li><div><b>Em perigo agora? Ligue 190.</b>É a polícia, a qualquer hora.</div></li>' +
      '<li><div><b>Ligue 180 para saber a unidade mais próxima</b>O 180 orienta e encaminha. Pergunte onde fica a unidade que atende a sua região e o horário. O 180 também atende por WhatsApp, no número +55 (61) 99610-0180, segundo o guia do Ministério das Mulheres.</div></li>' +
      '<li><div><b>Ligue antes de ir</b>Os dados e horários do site podem estar desatualizados.</div></li>' +
      '<li><div><b>Na delegacia, peça o registro e a medida protetiva</b>Pode ser uma delegacia da mulher ou uma delegacia comum. Diga que quer registrar a ocorrência (boletim de ocorrência) e pedir medida protetiva de urgência.</div></li>' +
      '<li><div><b>Depois do pedido</b>O prazo legal para o juiz decidir sobre a medida protetiva é de até 48 horas, segundo o mesmo guia.</div></li>' +
      '</ol><p class="src">Fonte: Ministério das Mulheres, Guia prático do Ligue 180, acesso em 20/12/2026. Este site não é um serviço de atendimento e não dá aconselhamento jurídico.</p></section>' +
      '<section aria-labelledby="h-long"><h2 id="h-long">Se a unidade for longe</h2><p>Pergunte ao 180 se há atendimento mais perto, inclusive sala especializada ou atendimento por videoconferência, onde existir. Atendimento virtual não substitui o acolhimento presencial, mas pode ser um primeiro passo.</p></section>' +
      '<section aria-labelledby="h-priv"><h2 id="h-priv">Cuidado com rastros</h2><p>Este site não guarda o que você digita e não tem login. O botão Sair rápido leva a outro site, mas <b>não apaga o histórico do navegador</b>, e a hospedagem pode registrar acessos técnicos. Se você mora com quem agride, considere usar uma aba anônima.</p></section>' +
      '<section aria-labelledby="h-more"><div class="help"><h3 id="h-more">Quer saber mais sobre a sua cidade?</h3>' +
      (cod ? '<div class="tels"><a href="cidade.html?c=' + RP.esc(cod) + '" style="background:var(--violet)">Ver o que a fonte registra</a></div>' : '<div class="tels"><a href="index.html" style="background:var(--violet)">Buscar a minha cidade</a></div>') +
      '<p class="small" style="margin:0">Este site não é um serviço de atendimento e não substitui o 190 nem o 180.</p></div></section></div>';
  }

  function semCidade() {
    app.innerHTML = corpo('<section style="border:0;padding-top:18px"><h2>Onde procurar</h2><p>Digite o nome da sua cidade para ver o que a fonte registra aqui.</p>' +
      '<div class="search"><label for="q" style="margin-top:0">Sua cidade</label><input id="q" type="text" autocomplete="off" placeholder="Digite o nome da cidade" aria-controls="sug"><ul class="sug" id="sug" hidden></ul></div></section>');
    RP.buscador(document.getElementById("q"), document.getElementById("sug"), "caminho.html");
    document.getElementById("pg").focus({ preventScroll: true });
  }

  if (!cod) { semCidade(); return; }
  if (!/^\d{7}$/.test(cod)) { RP.naoEncontrada(app); return; }
  RP.municipio(cod).then(function (m) {
    if (!m) { RP.naoEncontrada(app); return; }
    var st = m.rede.delegacia_mulher.status, onde;
    if (st === "tem") onde = "Segundo a fonte, " + RP.esc(m.nome) + " tem delegacia da mulher. Confirme o horário por telefone antes de ir.";
    else if (st === "nao_ha") onde = "Segundo a fonte, não consta delegacia da mulher em " + RP.esc(m.nome) + ". Isso não quer dizer que não haja atendimento: pela Lei 14.541/2023, a delegacia existente deve priorizar o atendimento da mulher por agente feminina, e qualquer delegacia pode registrar a ocorrência.";
    else onde = "A fonte oficial não traz informação sobre delegacia da mulher em " + RP.esc(m.nome) + ". Isso não significa que não exista. Pergunte ao 180.";
    var near = (m.mais_proxima && st !== "tem") ? '<div class="resume" style="margin-top:10px">Delegacia da mulher mais próxima que consta na fonte: <b>' + RP.esc(m.mais_proxima.nome) + ' (' + m.mais_proxima.uf + ')</b>, a ' + RP.textoDistancia(m.mais_proxima) + '. Não é o trajeto. Pergunte ao 180 qual unidade atende a sua região.</div>' : "";
    document.title = "Caminho em " + m.nome + " | Rede Prometida";
    app.innerHTML = corpo('<section style="border:0;padding-top:18px"><h2>Onde procurar em ' + RP.esc(m.nome) + ' (' + m.uf + ')</h2><div class="resume">' + onde + '</div>' + near +
      '<p class="src" style="margin-top:8px">Fonte: IBGE, MUNIC 2023, respondida pela prefeitura. <a href="caminho.html">Trocar de cidade</a></p></section>');
    document.getElementById("pg").focus({ preventScroll: true });
  }).catch(function (e) { RP.falha(app, e.message); });
});
