# Entendimento do projeto: Rede Prometida

[← Apresentação do projeto](../README.md)

## 1. O que motivou você a fazer esse projeto?

**Resposta:**

O problema de Segurança Pública que escolhi é a proteção da mulher contra a violência nas cidades onde o atendimento especializado é mais raro. A escolha parte dos dados, e não de uma história pessoal: o problema é nacional, medido, tem lei própria e rede de atendimento prevista, então o que falta não é regra, é acesso igual a ela. E esse acesso desigual tem endereço, o município onde a mulher mora, o que o torna algo que dá para mostrar, comparar e perguntar.

Os números dão a dimensão. O Fórum Brasileiro de Segurança Pública registrou 1.568 feminicídios em 2025, alta de 14,5% em relação a 2021 (B5). Em 2024, metade dos feminicídios aconteceu em cidades com até 100 mil habitantes, e a taxa nelas foi de 1,7 por 100 mil mulheres, contra 1,2 nas médias e 1,1 nas grandes (B5). Segundo o mesmo estudo, nessas cidades pequenas só 5% têm delegacia da mulher e 3% têm casa-abrigo, contra 81% e 40% nas cidades médias e 98% e 73% nas grandes (B5). Os 41% de mulheres que vivem nesses municípios e os 27,1% que têm ao menos um serviço especializado vêm da cobertura da imprensa do mesmo estudo (B6).

Dito com honestidade: esses números medem um tipo de crime, o mais grave, e o projeto **não afirma que uma coisa cause a outra**. Não diz que delegacia reduz feminicídio, porque a pesquisa a respeito é dividida, nem que cidade sem delegacia da mulher descumpre a lei: a Lei 14.541/2023 exige funcionamento 24 horas das delegacias da mulher que existem e, onde não há, prioridade de atendimento por agente feminina (B9). O que o projeto afirma é a desigualdade territorial do acesso. E ela pesa mais onde o risco medido é maior.

O que existia (painéis e mapas de serviços, ver o README) mostra onde há serviço. Faltava um caminho entre ver o dado e perguntar a quem decide: quem descobre que a cidade não tem serviço não sabe a quem perguntar (Estado, prefeitura ou Tribunal), nem como escrever, nem o que a lei garante de prazo.

## 2. Qual o impacto social do seu projeto?

**Resposta:**

**Quem é afetado:** mulheres em situação de violência, principalmente em cidades pequenas e médias, onde a rede especializada é mais rara (B5). **Quem usa o site:** (1) a mulher, ou quem a ajuda, que procura o caminho de atendimento; (2) vereadoras e vereadores, jornalistas locais, ONGs, conselhos municipais e cidadãs, que têm voz para cobrar e hoje não têm instrumento.

**O que muda:** para a mulher, um passo a passo curto que começa por 190 e Ligue 180, em linguagem simples, sem cadastro (B11). Para quem pode cobrar, o dado de cada cidade em uma tela, com fonte e ano, comparado com cidades do mesmo porte, e um **pedido de acesso à informação pronto**, endereçado ao órgão certo, com base legal e prazo: 20 dias, prorrogáveis por mais 10 (Lei 12.527/2011, art. 11) e recurso em 10 dias (art. 15) (B10). O pedido pergunta como a mulher é atendida hoje e solicita, como avaliação e nunca como acusação, o que o Estado consegue entregar no curto prazo: agente feminina e sala reservada na delegacia comum, videoconferência com unidade especializada, capacitação da equipe e divulgação do 180 (B9).

**Como pode crescer:** os 5.570 municípios já estão cobertos desde o primeiro dia, o site é estático (custo de manutenção próximo de zero) e o mesmo motor serve a outras redes de proteção. Várias cidades perguntando as mesmas coisas ao mesmo Estado formam um padrão que um gestor não consegue ignorar. O passo seguinte, **não entregue**, é um painel público de respostas, por compartilhamento voluntário e sem dados pessoais.

**Como verificar se o impacto acontece:** o site não rastreia ninguém, de propósito, então não mede por analytics. O que dá para verificar: cobertura (5.570 municípios, com selo por cidade), uso em teste com pessoas da área e, na próxima versão, a taxa de resposta e o prazo médio dos pedidos compartilhados. O projeto **não promete** que um pedido crie uma delegacia, reduza crimes ou obrigue alguém a agir: torna a lacuna visível e a pergunta fácil de fazer.

## 3. Como o seu projeto funciona?

**Resposta:**

**Percurso principal:** a pessoa busca a cidade, vê o que a fonte oficial registra (delegacia da mulher, casa-abrigo ou acolhimento, centro de referência), com os status "Tem, segundo a fonte", "Não há, segundo a fonte" ou "Sem informação", compara com cidades do mesmo porte no estado e no país, vê a delegacia da mulher mais próxima que consta na fonte e aperta "Pergunte ao órgão" para gerar o pedido. Há também a porta "Preciso de orientação", com o caminho de atendimento.

**Tecnologias e por quê:** um pipeline em Python com pandas lê as bases públicas, cruza por código IBGE e gera JSON e CSV estáticos (`python -m pipeline.build`). O site é HTML, CSS e JavaScript puro, sem build e sem bibliotecas, porque precisa rodar em hospedagem compartilhada, abrir rápido em conexão fraca e não enviar nada a terceiros. O pedido é um modelo fixo montado no navegador, sem IA no uso: é reprodutível, revisável e cada número é rastreável à fonte. Há 29 testes automatizados.

**De onde vêm os dados (todos públicos, sem dado pessoal):** MUNIC 2023 do IBGE, respondida pelas prefeituras, para os serviços por município (B1, B2); Censo 2022, tabela 9514 do SIDRA, para população e população feminina (B3); coordenadas do repositório kelvins/Municipios-Brasileiros, para a distância em linha reta (B4); 10º Diagnóstico do Ministério da Justiça para o contexto nacional (B7). O porte de cada cidade usa o Censo 2022. A distância é "cerca de X km em linha reta entre pontos de referência dos municípios", um fato de cobrança e não uma rota.

**Regras que protegem contra leitura errada:** "Sem informação" nunca vira "não existe". Nos 1.331 municípios em que a MUNIC traz um traço no campo da delegacia da mulher, o dicionário do IBGE não define o traço, então o site mostra "Sem informação" com nota visível. O percentual de cidades do mesmo porte com delegacia usa como denominador só as cidades com informação, e o n aparece na tela. Entre as 5.251 cidades até 100 mil habitantes, **pelo menos 281 informaram ter delegacia da mulher, segundo a prefeitura em 2023 (5,4%)**; 3.634 informaram que não têm e 1.336 não informaram (a proporção sobre as 3.915 que informaram é 7,2%). Sem ranking de cidades e sem rótulo de "segura" ou "perigosa".

**O que já funciona:** tudo o que está no README, publicado na HostGator, com teste de rede (nenhuma requisição externa, nenhum cookie). **Limitações atuais:** dado de 2023 e respondido pela prefeitura, podendo estar desatualizado, e a delegacia é do Estado; atendimento alternativo, patrulha Maria da Penha e juizado não constam na MUNIC e a página da cidade traz só uma nota sobre eles; as coordenadas não informam se são da sede ou do centro; o texto do pedido ainda não foi validado por pessoa da área; o botão "Sair rápido" não apaga o histórico do navegador. O site é transparência e orientação, não serviço de emergência.

## 4. Faça o pitch do seu projeto

**Resposta:**

*Descritivo completo com prints (versão em texto; vídeo não incluído).*

### O problema

Toda mulher tem direito à proteção. O atendimento especializado ainda depende de onde ela mora.

O Brasil registrou 1.568 feminicídios em 2025 (B5). Metade dos feminicídios de 2024 aconteceu em cidades com até 100 mil habitantes. Nelas, só 5% têm delegacia da mulher. Nas cidades médias, 81%. Nas com mais de 500 mil habitantes, 98% (B5). A lei já fala em atendimento 24 horas e em agente feminina (B9), e no 10º Diagnóstico do Ministério da Justiça só 22% das delegacias exclusivas da mulher informaram funcionar 24 horas (62 de 282) (B7). Mas quem poderia cobrar uma resposta, uma vereadora do interior, uma jornalista local, um conselho, não tem um caminho simples entre ver o dado e perguntar ao órgão certo.

Os números medem um tipo de crime e não afirmam causa: o projeto mostra que a rede é desigual justamente onde o risco medido é maior.

![Primeira tela no computador: o que o site é, as duas portas, a busca e os números do FBSP](imagens/01-inicio-bolinhas.png)

![Primeira tela no celular (largura 390)](imagens/home-390.png)

### A solução: o pedido pronto

A Rede Prometida mostra, para cada um dos 5.570 municípios, o que a fonte oficial registra, compara com cidades do mesmo porte e entrega o pedido de acesso à informação pronto, para o órgão certo. Um exemplo real, com dados públicos: **Camocim, no Ceará**, 62.326 habitantes. Segundo a prefeitura, em 2023, o município não tem delegacia da mulher. Entre as cidades do mesmo porte no Ceará, 13,8% têm, e no Brasil, 44,7%. A mais próxima que consta na fonte é Parnaíba (PI), a cerca de 102,3 km em linha reta entre pontos de referência, e isso não é o trajeto. O site diz que isso não prova que a mulher fique sem atendimento: ela pode ser atendida na delegacia comum ou em outra cidade.

![Raio-X de Camocim (CE): o que a fonte registra, comparação por porte e delegacia mais próxima](imagens/02-cidade-camocim.png)

Ao apertar **"Pergunte ao órgão"**, o site monta o pedido, com contexto e fonte, perguntas e solicitações viáveis, base legal e prazo. O pedido **não pede só "criem uma delegacia"**: pergunta como a mulher é atendida hoje e pede que o órgão avalie agente feminina e sala reservada na delegacia comum, videoconferência com unidade especializada e capacitação da equipe. O tom é de pergunta. Quem pede escolhe seu papel (cidadã, vereadora, jornalista, ONG, conselho) e o destinatário (Secretaria de Segurança Pública, prefeitura ou Tribunal de Justiça). Depois de enviar, o site mostra o prazo (20 dias, mais 10) e o recurso (10 dias) (B10).

![Pedido de informação gerado para Camocim, com perguntas, solicitações e "Depois de enviar"](imagens/03-pedido-camocim.png)

### Honesto com os dados

Quando a fonte não traz resposta, o site diz "Sem informação", e nunca "não tem". Em Parazinho (RN) a fonte traz um traço no campo da delegacia da mulher, que o IBGE não define, e o site mostra isso com uma nota visível.

![Parazinho (RN): estado "Sem informação" com a nota sobre o traço da fonte](imagens/04-cidade-sem-informacao-parazinho.png)

### Para quem precisa de orientação

A porta "Preciso de orientação" começa sempre por 190 e Ligue 180, só traz o que o guia oficial do Ligue 180 sustenta (B11) e diz "ligue antes de ir". Em toda página aparecem 190 e Ligue 180. O botão "Sair rápido" ajuda, mas o site avisa que não apaga o histórico do navegador.

![Caminho de atendimento, começando por 190 e 180](imagens/05-caminho.png)

### Para quem pergunta e cobra

A porta "Ver minha cidade e perguntar ao poder público" explica, por perfil (vereadora, jornalista, ONG, conselho, pesquisadora, cidadã), o que cada um encontra e o que fazer com a resposta.

![Página Para quem pergunta e cobra](imagens/06-quem-cobra.png)

### Por que importa

Sem cadastro, sem dados de vítima, sem rastreamento, sem requisições a terceiros, sem custo. Cada cidade mostra fonte, ano e selo de cobertura, e o CSV com os 5.570 municípios é aberto. O site é transparência e orientação, não serviço de emergência. Não prometemos que um pedido crie uma delegacia: tornamos a lacuna visível e a pergunta fácil de fazer, e a resposta do órgão é informação pública. Se a proteção é um direito de todas, por que o atendimento especializado depende de onde você mora?

## Bibliografia

Datas de acesso em 20/12/2026, salvo indicação. As fontes marcadas como "lida em" ou "não conferida" indicam o limite do que consegui verificar.

### B1. Pesquisa de Informações Básicas Municipais (MUNIC) 2023, Base_MUNIC_2023.xlsx

- **Autor ou instituição:** IBGE
- **Publicação:** 2023 (pesquisa respondida pelas prefeituras)
- **Link ou identificação da fonte:** https://ftp.ibge.gov.br/Perfil_Municipios/2023/Base_de_Dados/Base_MUNIC_2023.xlsx
- **Data de acesso:** 20/12/2026
- **Informação utilizada:** colunas `MSEG168` (delegacia especializada no atendimento à mulher), `MPPM20` (casa-abrigo ou acolhimento) e `MPPM24a1` (CEAM ou NIAM), por município, e a ocorrência do traço em `MSEG168`
- **Onde foi utilizada:** perguntas 1, 3 e 4; todo o site (cidade, pedido, comparação por porte)

### B2. MUNIC 2023, Índice de Tabelas de Resultados

- **Autor ou instituição:** IBGE
- **Publicação:** 2023
- **Link ou identificação da fonte:** https://ftp.ibge.gov.br/Perfil_Municipios/2023/Tabelas_de_Resultados/Indice_de_Tabelas.pdf
- **Data de acesso:** 20/12/2026
- **Informação utilizada:** confirmação de que as tabelas de resultados são agregadas, e não por município, o que levou ao uso da base por município (B1)
- **Onde foi utilizada:** pergunta 3 (de onde vêm os dados)

### B3. Censo Demográfico 2022, tabela 9514: população residente por sexo, idade e forma de declaração da idade

- **Autor ou instituição:** IBGE, SIDRA
- **Publicação:** 2022 (divulgada em 2023)
- **Link ou identificação da fonte:** https://servicodados.ibge.gov.br/api/v3/agregados/9514/periodos/2022/variaveis/93 (consulta feita com os parâmetros descritos em `docs/fontes.md`)
- **Data de acesso:** 20/12/2026
- **Informação utilizada:** população total e feminina dos 5.570 municípios (Brasil: 203.080.756 pessoas e 104.548.325 mulheres) e as faixas de porte
- **Onde foi utilizada:** perguntas 2 e 3; porte, comparação e texto do pedido

### B4. Municípios Brasileiros (latitude e longitude), licença MIT

- **Autor ou instituição:** Kelvin S. do Prado (repositório kelvins/Municipios-Brasileiros, GitHub)
- **Publicação:** não informada
- **Link ou identificação da fonte:** https://github.com/kelvins/Municipios-Brasileiros (arquivo `csv/municipios.csv`)
- **Data de acesso:** 20/12/2026
- **Informação utilizada:** coordenadas dos municípios, para a distância em linha reta (o autor não documenta se são da sede ou do centro)
- **Onde foi utilizada:** pergunta 3; "delegacia da mulher mais próxima"

### B5. Retrato dos feminicídios no Brasil (infográfico)

- **Autor ou instituição:** Fórum Brasileiro de Segurança Pública (FBSP)
- **Publicação:** março de 2026 (dados de 2024 e 2025)
- **Link ou identificação da fonte:** https://forumseguranca.org.br/wp-content/uploads/2026/03/infografico-dia-mulher-2026.pdf
- **Data de acesso:** 20/12/2026 (texto do PDF lido integralmente)
- **Informação utilizada:** 1.568 feminicídios em 2025, alta de 14,5% sobre 2021; 50% dos feminicídios de 2024 em cidades com até 100 mil habitantes; taxas de 1,7, 1,2 e 1,1 por 100 mil mulheres por porte; 5% e 3% (pequenas), 81% e 40% (médias) e 98% e 73% (grandes) com delegacia da mulher e casa-abrigo. O infográfico fala em 41% "da população" nesses municípios
- **Onde foi utilizada:** perguntas 1 e 4; página inicial do site

### B6. "Metade dos feminicídios ocorre em cidades com até 100 mil habitantes, onde só 5% têm delegacia da mulher"

- **Autor ou instituição:** reportagem publicada no Bem Paraná e no Jornal de Brasília sobre o estudo do FBSP
- **Publicação:** março de 2026
- **Link ou identificação da fonte:** https://www.bemparana.com.br/noticias/brasil/metade-dos-feminicidios-ocorre-em-cidades-com-ate-100-mil-habitantes-onde-so-5-tem-delegacia-da-mulher/
- **Data de acesso:** 20/12/2026 (lida em resumo de busca)
- **Informação utilizada:** 41% das mulheres vivem nesses municípios e 72,9% deles não têm nenhum serviço especializado, o que dá os 27,1% com ao menos um (cálculo do projeto). Fonte secundária, a conferir no relatório completo do FBSP
- **Onde foi utilizada:** pergunta 1; página inicial do site

### B7. 10º Diagnóstico Nacional das Unidades de Polícia Civil Especializadas no Atendimento às Mulheres, ano-base 2025

- **Autor ou instituição:** Ministério da Justiça e Segurança Pública
- **Publicação:** 2026
- **Link ou identificação da fonte:** https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/relatorio-10o-diagnostico-nacional-das-unidades-especializadas-em-atendimento-a-mulher-2025.pdf/
- **Data de acesso:** 20/12/2026
- **Informação utilizada:** 62 de 282 delegacias exclusivas da mulher informaram funcionar 24 horas (22,0%); 585 unidades identificadas e 530 respondentes
- **Onde foi utilizada:** pergunta 4; página inicial do site

### B8. Nos primeiros 100 dias do Pacto Contra o Feminicídio, CNJ fortalece ações de proteção às mulheres

- **Autor ou instituição:** Conselho Nacional de Justiça (Agência CNJ de Notícias)
- **Publicação:** 19 de maio de 2026
- **Link ou identificação da fonte:** https://www.cnj.jus.br/nos-primeiros-100-dias-do-pacto-contra-o-feminicidio-cnj-fortalece-acoes-de-protecao-as-mulheres/
- **Data de acesso:** 20/12/2026 (a página recusou o acesso automatizado, com erro 403, e foi lida por completo no navegador)
- **Informação utilizada:** o tempo médio de apreciação das medidas protetivas de urgência caiu de cerca de 14 dias em 2020 para aproximadamente três dias em 2026; 53% das decisões são proferidas no mesmo dia do ajuizamento; cerca de 90% dos pedidos são analisados em até dois dias
- **Onde foi utilizada:** página inicial do site (bloco "A lei prevê. A realidade ainda não chegou")

#### Decisão registrada em 20/12/2026 sobre os números do CNJ

A versão anterior da página inicial dizia "945 mil pedidos de medida protetiva chegaram à Justiça em 2025". Esse número **não foi confirmado** em fonte primária e foi **retirado**. Regra adotada: só entra número do CNJ que a página oficial confirme, com ano, dizendo o que é (aqui, "apreciadas"). Textos que ficaram no site: "+950 mil medidas protetivas de urgência foram apreciadas pelo Judiciário em 2025 (CNJ, 11/05/2026)" e "cerca de 90% dos pedidos de medida protetiva são analisados em até dois dias, e 53% das decisões saem no mesmo dia do ajuizamento; o tempo médio caiu de cerca de 14 dias em 2020 para cerca de 3 dias em 2026 (CNJ, 19/05/2026)". O número exato de 2025 e a divisão entre pedidos e concedidas ficam sem uso até haver o dado primário.

### B9. Lei 14.541, de 3 de abril de 2023

- **Autor ou instituição:** Presidência da República
- **Publicação:** 3 de abril de 2023 (DOU de 4/4/2023)
- **Link ou identificação da fonte:** https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14541.htm
- **Data de acesso:** 20/12/2026
- **Informação utilizada:** art. 3º, caput (funcionamento ininterrupto, inclusive em feriados e finais de semana) e art. 4º (onde não houver delegacia especializada, a delegacia existente deve priorizar o atendimento da mulher por agente feminina especializada). O art. 3º, § 1º trata de sala reservada e policiais do sexo feminino, de forma geral
- **Onde foi utilizada:** perguntas 1, 2 e 4; texto do pedido e do site

### B10. Lei 12.527, de 18 de novembro de 2011 (Lei de Acesso à Informação)

- **Autor ou instituição:** Presidência da República
- **Publicação:** 18 de novembro de 2011
- **Link ou identificação da fonte:** https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm
- **Data de acesso:** 20/12/2026
- **Informação utilizada:** art. 11, § 1º (resposta em até 20 dias) e § 2º (prorrogação por mais 10 dias, com justificativa expressa); art. 15 (recurso em 10 dias da ciência da decisão); art. 45 (estados e municípios podem definir regras específicas, por isso o canal de protocolo varia)
- **Onde foi utilizada:** perguntas 2 e 4; texto do pedido e "Depois de enviar"

### B11. Guia prático: Ligue 180, Central de Atendimento à Mulher

- **Autor ou instituição:** Ministério das Mulheres
- **Publicação:** não informada na versão consultada
- **Link ou identificação da fonte:** https://www.gov.br/mulheres/pt-br/central-de-conteudos/publicacoes/guia-pratico-ligue-180_versao_defeso_eleitoral.pdf/@@display-file/file
- **Data de acesso:** 20/12/2026
- **Informação utilizada:** 190 em urgência, Ligue 180 a qualquer hora, WhatsApp +55 (61) 99610-0180, atendimento em delegacia especializada ou comum, boletim de ocorrência, medida protetiva e prazo de até 48 horas. O guia também orienta apagar o histórico da chamada, o que o site **não** repete
- **Onde foi utilizada:** pergunta 2 e 4; página "Caminho"

### B12. Painel da Rede de Atendimento (Ligue 180)

- **Autor ou instituição:** Ministério das Mulheres
- **Publicação:** não informada
- **Link ou identificação da fonte:** https://www.gov.br/mulheres/pt-br/ligue180/painel-da-rede-de-atendimento
- **Data de acesso:** 20/12/2026
- **Informação utilizada:** observação de que o painel é um relatório Power BI embutido, sem exportação oficial da lista, e por isso não foi usado como fonte de dados
- **Onde foi utilizada:** README (seção "Parecidos e diferença")

### B13. Canais de acesso à informação de estados (observados)

- **Autor ou instituição:** Governo do Rio de Janeiro (manual do Fala.BR e e-SIC), Governo de Minas Gerais (Serviço de Informação ao Cidadão) e Secretaria de Meio Ambiente, Infraestrutura e Logística de São Paulo (Fala.SP)
- **Publicação:** não informada
- **Link ou identificação da fonte:** https://www.rj.gov.br/planejamento/sites/default/files/arquivos_paginas/Manual%20do%20Usu%C3%A1rio%20Fala.BR%20e%20E_SIC.pdf ; https://www.mg.gov.br/gabinetemilitar/pagina/servico-de-informacao-ao-cidadao ; https://semil.sp.gov.br/sic-servico-de-informacoes-ao-cidadao/
- **Data de acesso:** 20/12/2026 (RJ e SP lidos por busca, confiança média)
- **Informação utilizada:** os nomes dos canais variam (e-SIC, Fala.BR, Fala.SP), por isso o pedido manda procurar "Acesso à Informação", "e-SIC" ou "Fala.BR" no site do órgão, sem indicar um endereço único
- **Onde foi utilizada:** texto do pedido; `docs/metodologia.md`

### B14. Projetos parecidos citados no README

- **Autor ou instituição:** Mapa do Acolhimento (https://www.mapadoacolhimento.org/, acessado em 20/12/2026); mapa das delegacias da mulher da AzMina, MOPS/MDS, Ela Protegida e Mapa Nacional da Violência de Gênero do Senado, citados pelo nome a partir do plano do projeto
- **Link ou identificação da fonte:** só o Mapa do Acolhimento teve o endereço conferido; para os demais, **o link não foi conferido nesta versão**
- **Informação utilizada:** a existência desses projetos, para dizer o que o site faz de diferente (diagnóstico da lacuna por porte e pedido pronto), sem críticas a eles
- **Onde foi utilizada:** README, "Parecidos e diferença", e página de metodologia do site

### B15. CNJ se prepara para encontro nacional do Judiciário e apresenta estratégias baseadas em dados

- **Autor ou instituição:** Conselho Nacional de Justiça (Agência CNJ de Notícias)
- **Publicação:** 11 de maio de 2026
- **Link ou identificação da fonte:** https://www.cnj.jus.br/cnj-se-prepara-para-encontro-nacional-do-judiciario-e-apresenta-estrategias-baseadas-em-dados/
- **Data de acesso:** 20/12/2026 (lida no navegador)
- **Informação utilizada:** "em 2025, foram apreciadas mais de 950 mil medidas protetivas". O texto usa "apreciadas", e não "pedidos" nem "concedidas", e o site usa a mesma palavra. A mesma página cita cerca de 620 mil medidas concedidas sem deixar explícito o ano, por isso esse número não foi usado
- **Onde foi utilizada:** página inicial do site (bloco "O tamanho do problema")
