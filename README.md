# Rede Prometida

**Hackathon de Natal, Papo de Dev RJ, 2026**  
**Tema:** Segurança Pública  
**Participante:** Leonardo do Nascimento Barboza  
**Área de atuação:** Dados (análise de dados, com foco em engenharia de dados)  
**Formato da entrega:** site estático publicado na HostGator  
**Pitch:** descritivo completo com prints em [docs/perguntas-projeto.md](docs/perguntas-projeto.md#4-faça-o-pitch-do-seu-projeto)  
**Perfil para divulgação em caso de premiação:** https://github.com/leonardo808barboza-maker

**Cada um dos 5.570 municípios tem a sua página, com a rede registrada na fonte oficial, a comparação com cidades do mesmo porte e o pedido de informação pronto.** Exemplo: [Camocim (CE)](https://leonardodonascimento1796907548864.1780279.meusitehostgator.com.br/cidade.html?c=2302602).

**Para quem é:** vereadoras, jornalistas, ONGs, conselhos, pesquisadoras e qualquer pessoa que queira perguntar ao poder público. Se você precisa de ajuda agora, ligue 190 ou 180.

## Entenda em 30 segundos

- **O problema:** o atendimento especializado à mulher depende de onde ela mora. Metade dos feminicídios de 2024 foi em cidades de até 100 mil habitantes, e só 5% delas têm delegacia da mulher (FBSP).
- **O que falta:** os dados existem, são oficiais e públicos (IBGE, FBSP, CNJ), mas estão espalhados em bases e formatos que a sociedade não consegue ler. Ninguém vê, cidade por cidade, o que existe e o que falta.
- **O que o site faz:** reúne essas fontes e mostra, para cada um dos 5.570 municípios, a rede registrada e a comparação com cidades do mesmo porte. Depois monta o pedido de informação, com as perguntas certas para o órgão certo.
- **Para quem:** vereadora, jornalista, ONG, pesquisadora e cidadã. O site entrega os dados e o modelo de pedido. Quem envia é você, e a resposta, ou a falta dela, vira informação pública.
- **Se você precisa de ajuda agora:** ligue 190 (polícia) ou 180 (orientação, a qualquer hora).
- **O que o site não é:** não é serviço de emergência, nem canal de denúncia, nem ranking de cidades, e não guarda dados de quem usa.

## Como funciona

1. **Veja a sua cidade:** o que a fonte oficial registra, sempre com fonte e ano.
2. **Compare:** com cidades do mesmo tamanho, no seu estado e no país.
3. **Pergunte:** um pedido de informação pronto, pela Lei de Acesso à Informação, para o órgão certo, com perguntas e solicitações viáveis. Você revisa e envia.
4. **Use a resposta:** a resposta do órgão é informação pública. Vereadoras levam à Câmara, jornalistas à pauta, ONGs ao relatório. Sem resposta no prazo, cabe recurso.

## Sobre o projeto

**Toda mulher tem direito à proteção. O atendimento especializado ainda depende de onde ela mora.**

A Rede Prometida é um site público e gratuito que mostra, para cada um dos 5.570 municípios, o que a fonte oficial registra da rede de proteção à mulher (delegacia da mulher, casa-abrigo ou acolhimento, centro de referência), compara a cidade com outras do mesmo porte e entrega um **pedido de acesso à informação pronto** (Lei 12.527/2011), endereçado ao órgão certo, para perguntar o que está sendo feito. O pedido nunca pede só "criem uma delegacia": pergunta por agente feminina e sala reservada, videoconferência com unidade especializada, capacitação da equipe e atendimento regional.

Há duas portas. **"Preciso de orientação"** leva ao caminho de atendimento, que começa sempre por 190 e Ligue 180. **"Ver minha cidade e perguntar ao poder público"** (a página "Para quem pergunta e cobra") é para vereadoras, jornalistas, ONGs, conselhos e cidadãs, e leva ao pedido.

O site não coleta dados, não tem login, não usa cookies de rastreio e não faz requisições a serviços de terceiros. Não é serviço de emergência: em perigo, 190 e Ligue 180.

**O que foi entregue:** pipeline em Python que gera os dados, site estático, 29 testes automatizados, documentação de método e fontes. **O que não foi entregue:** painel público de respostas, mapa, patrulha Maria da Penha e juizado por município (a MUNIC 2023 não pergunta), vídeo do pitch.

## Acesso à entrega

**Site publicado na HostGator:** https://leonardodonascimento1796907548864.1780279.meusitehostgator.com.br/

**Código-fonte:** https://github.com/leonardo808barboza-maker/rede-prometida

## Versão entregue

**Identificação da versão:** o link do commit entregue vai no e-mail de submissão. O conteúdo de `site/` neste repositório é idêntico ao do commit [`b8497de`](https://github.com/leonardo808barboza-maker/rede-prometida/commit/b8497de), que é a versão publicada na hospedagem. Depois desse commit só houve mudanças em documentação, fora de `site/` (confira com `git diff b8497de HEAD --stat -- site`, que deve sair vazio).

O repositório e os materiais ficam acessíveis à organização de 21 a 25/12/2026, sem alteração da versão entregue.

## Funcionalidades e resultados

- **Busca** por município (5.570) e cidades de exemplo, conferidas à mão contra a planilha original: Lavras do Sul (RS), Ivinhema (MS), Camocim (CE), Nova Friburgo (RJ) e Porto Alegre (RS).
- **Raio-X do município** (`cidade.html?c=CODIGO_IBGE`): população e população feminina (Censo 2022), o que a MUNIC 2023 registra, com os status "Tem, segundo a fonte", "Não há, segundo a fonte" e "Sem informação", selo de cobertura, comparação com cidades do mesmo porte (no estado e no Brasil, com o n), delegacia da mulher mais próxima que consta na fonte ("cerca de X km em linha reta entre pontos de referência dos municípios", não é o trajeto) e glossário em cada serviço.
- **Pedido de informação** (`oficio.html?c=CODIGO_IBGE`): modelo fixo, sem IA, com 5 papéis e 3 destinatários (Secretaria de Segurança Pública, prefeitura ou Tribunal de Justiça), contexto com fonte, perguntas, solicitações viáveis, prazo do art. 11, recurso do art. 15 e canais de protocolo. Copiar, abrir no e-mail, imprimir ou salvar PDF.
- **Caminho** (`caminho.html`): passos curtos com 190, 180 e WhatsApp do 180, só com o que o guia oficial do Ligue 180 sustenta.
- **Para quem pergunta e cobra**, **metodologia** e **dados abertos**: CSV nacional dos 5.570 municípios e CSV da cidade gerado no navegador.
- **Resultado principal:** entre 5.251 cidades até 100 mil habitantes, **pelo menos 281 informaram ter delegacia da mulher, segundo a prefeitura em 2023 (5,4%)**; 3.634 informaram que não têm e 1.336 não informaram. Por faixa de porte, a proporção sobe de 0,9% (até 20 mil, entre as que informaram) para 100% (mais de 500 mil). Tabela completa em [docs/metodologia.md](docs/metodologia.md).
- **Estados tratados:** cidade não encontrada, fonte sem dado, falha ao carregar, sem JavaScript e impressão.

## Tecnologias utilizadas

Python 3.11 ou mais novo com pandas e openpyxl (pipeline), pytest (testes), HTML, CSS e JavaScript puro (site, sem build e sem bibliotecas), JSON estático, hospedagem compartilhada (cPanel). Fontes do sistema, ícones em SVG inline. Desenvolvido com apoio do Claude.

## Como executar e testar

Requisitos: Python 3.11 ou mais novo e acesso à internet na primeira execução (para baixar as bases públicas).

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m pipeline.build
.\.venv\Scripts\python.exe -m pytest
.\.venv\Scripts\python.exe -m http.server 8765 --directory site
```

Depois abra http://localhost:8765. `pipeline.build` baixa as fontes para `data/raw` (fora do Git, via `pipeline/download.py`) e gera `site/data`. O site precisa ser servido por HTTP: o navegador não carrega os JSON por `file://`. Os 29 testes conferem 5.570 municípios, códigos IBGE únicos, ausência de nulos críticos, distância, regras de classificação e as cinco cidades de exemplo.

## Percurso para avaliação

1. Abra o site e veja as **100 bolinhas** (5, 81 e 98 de 100: números do FBSP por porte de cidade).
2. Busque **Camocim** (CE) ou clique no exemplo. O Raio-X mostra que, segundo a prefeitura, o município não tem delegacia da mulher, que a mais próxima que consta é Parnaíba (PI) a cerca de 102,3 km em linha reta entre pontos de referência, e a comparação com 13,8% no Ceará e 44,7% no Brasil entre as cidades do mesmo porte.
3. Toque em **Pergunte ao órgão**. O pedido sai pronto, endereçado à Secretaria de Segurança Pública do Ceará. Troque o papel e o destinatário e veja o texto mudar.
4. Abra **Parazinho** (RN, `cidade.html?c=2408805`) para ver o estado "Sem informação" com a nota sobre o traço da fonte.
5. Os dados do site vêm de bases públicas (IBGE). Não há dados fictícios no site publicado.

## Configuração e variáveis de ambiente

O projeto não usa segredos nem variáveis de ambiente. O `.env.example` só registra isso.

## Organização do projeto

```text
README.md
requirements.txt
docs/
  perguntas-projeto.md    as quatro perguntas, pitch com prints e bibliografia
  fontes.md               inventário de fontes com datas de acesso
  metodologia.md          regras de classificação, denominador, distância, pedido
  publicacao.md           como subir o site pelo cPanel
  m0-achados.md           teste de dados do M0
  imagens/                prints do pitch
pipeline/                 download.py, build.py, config.py
site/                     o site publicado (HTML, CSS, JS e data/)
tests/                    testes do pipeline
```

## Documentação complementar

Consulte o documento de [entendimento do projeto](docs/perguntas-projeto.md), com as respostas às quatro perguntas obrigatórias (motivação, impacto social, funcionamento e pitch) e a bibliografia.

## Impacto e como medir

O site não coleta dados, então o impacto é descrito como cadeia, e não medido por rastreamento (escolha de privacidade): informação (a lacuna fica visível por cidade), instrumento (pergunta específica, ancorada em lei e com prazo), resposta pública (informação pública) e uso (Câmara, pauta, relatório). Não prometemos que um pedido crie uma delegacia ou reduza crimes. Como verificar: cobertura (5.570 municípios e selo por cidade), testes de uso com pessoas da área e, numa próxima versão, compartilhamento voluntário das respostas recebidas, sem dados pessoais, num painel público de taxa de resposta e prazo.

## Parecidos e diferença

Painel Ligue 180 (Ministério das Mulheres), Mapa do Acolhimento, mapa das delegacias da mulher da AzMina, MOPS/MDS, Ela Protegida (plataforma de relato e triagem), painéis estaduais e Mapa Nacional da Violência de Gênero do Senado já mostram serviços ou dados de violência. Nenhum é criticado aqui, e não conseguimos provar que nada igual exista. O que fazemos de diferente é medir a lacuna por porte de cidade e entregar o pedido pronto ao órgão certo, sem coletar dado de vítima.

Observação datada (20/12/2026): o Painel da Rede de Atendimento do Ligue 180 é um relatório Power BI embutido na página do Ministério das Mulheres, e a página não oferece download da lista de serviços. Por isso o projeto não usa os dados dele.

## Privacidade e teste de rede

Teste de 20/12/2026 (aba Network e Resource Timing, site servido em subpasta): 11 páginas e estados, 0 requisições fora do próprio site, 0 cookies, 0 itens em localStorage e sessionStorage e 0 erros no console. A única saída para outro endereço é o botão "Sair rápido", que só navega quando é clicado (ou com Esc três vezes), e ele **não apaga o histórico do navegador**. A hospedagem pode registrar acessos técnicos, como o endereço de IP.

## Uso de IA

Este projeto foi planejado e desenvolvido com apoio do Claude, da Anthropic (planejamento, código, testes e documentação), sob revisão do autor. O site **não usa IA**: o pedido de informação é um modelo fixo e revisável, e nenhum texto é gerado no momento do uso.

## Como chegar às pessoas

O site não coleta dados nem faz propaganda, então a chegada depende de quem leva a página adiante. A ideia, sem prometer resultado:

- **ONGs e conselhos de direitos da mulher:** enviar a página da cidade, com o botão "Pergunte ao órgão", para que usem o pedido pronto e a comparação por porte no relatório e na cobrança.
- **Jornalistas locais:** enviar a página da cidade e o pedido, que servem de ponto de partida para uma pauta com dado oficial e pergunta ao órgão.
- **Vereadoras e vereadores:** enviar a página da cidade como base para um requerimento de informação da Câmara (instrumento com regras do regimento local).
- **Cidades vitrine como porta de entrada:** Lavras do Sul (RS), Ivinhema (MS), Camocim (CE), Nova Friburgo (RJ) e Porto Alegre (RS) têm os valores conferidos à mão contra a planilha original, e servem para demonstrar o caminho completo, da busca ao pedido.
- Para cada pessoa, a mensagem é a mesma: o link `cidade.html?c=CODIGO_IBGE` da cidade dela e a frase "veja o que a fonte oficial registra e pergunte ao órgão certo".

## Limites dos dados e próximas fontes

Hoje o site usa **uma única fonte de rede de serviços por município: a MUNIC 2023 do IBGE**, respondida pelas prefeituras. Ela pergunta só sobre delegacia da mulher, casa-abrigo ou acolhimento e centro de referência. Não pergunta sobre atendimento especializado alternativo, patrulha Maria da Penha nem juizado, e traz um traço, que o IBGE não define, em 1.331 municípios no campo da delegacia da mulher (tratado como "Sem informação"). O dado é de 2023 e pode estar desatualizado.

Como próximos passos, sem prometer prazo: mais fontes oficiais com exportação por município quando existirem, um mapa feito sem serviço de terceiros e mais interatividade na comparação. Nada disso foi entregue nesta versão.

## Limitações e próximos passos

- Dados da MUNIC 2023, respondida pelas prefeituras: podem estar desatualizados, e a delegacia da mulher é do Estado. Só delegacia física por município. Um serviço pode estar em outra cidade e atender a região.
- 1.331 municípios têm um traço no campo da delegacia da mulher, que o dicionário do IBGE não define. O site os mostra como "Sem informação", com nota.
- Atendimento alternativo, patrulha Maria da Penha e juizado não são perguntados pela MUNIC 2023: a página da cidade traz só uma nota sobre eles, e no CSV da cidade eles aparecem como "Sem informação".
- As coordenadas vêm de repositório aberto que não informa se o ponto é a sede ou o centro do município.
- O texto do pedido e a regra de competência ainda não foram validados por pessoa da área (policial ou jurista). Os números nacionais da página inicial vêm do FBSP (conferidos no infográfico oficial) e do CNJ (conferidos nas notas oficiais do CNJ): ver a bibliografia.
- Próximos passos: painel público de respostas, mais fontes (Sinesp, Judiciário), validação do texto com profissionais, lembrete de prazo e o mesmo motor para outras redes de proteção.
- Cruzar a cobertura da rede com feminicídios por município (dados das secretarias estaduais de segurança) para mostrar onde falta suporte especializado onde a violência é maior.
