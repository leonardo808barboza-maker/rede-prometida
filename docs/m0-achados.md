# M0: teste de dados (domingo, 20/12/2026)

Documento interno de trabalho. Todas as consultas foram feitas em 20/12/2026. Nenhum número de tabela, coluna ou URL foi presumido: o que não foi encontrado está dito como não encontrado.

## Decisão

**GO com ressalva.** Há população feminina por município (Censo 2022, SIDRA 9514) e lista municipal da delegacia da mulher, do abrigo e do centro de referência apenas na MUNIC 2023. O Painel Ligue 180 não tem exportação oficial, então não entra. Regra da seção 6 do plano: só MUNIC significa "GO com ressalva", com o ano bem visível e o texto "segundo a prefeitura, em 2023".

| Item | Resultado | Decisão |
|---|---|---|
| 1. Painel Ligue 180 | Power BI embutido, sem botão de exportação oficial encontrado | Não usar (não raspar) |
| 2. Censo 2022 por sexo e município | SIDRA tabela 9514, 5.570 municípios, total conferido | Usar |
| 3. MUNIC 2023 | Base por município, 5.570 linhas, código IBGE de 7 dígitos | Fonte principal |
| 4. Sinesp | Página oficial existe, link da base não resolveu nesta máquina | Fora do MVP |
| 5. Painel de qualidade da Senasp | Acórdão 999/2026 existe e determina o painel. Publicação não confirmada | Não depender |
| 6. Mapa do Acolhimento | Tem mapa de serviços públicos e rede de voluntárias | Citar como parecido |
| 7. Salas e videoconferência | Nenhuma fonte nacional por município registra | Declarar a limitação |
| 9. Teste de ponta a ponta | 5 cidades conferidas contra a planilha original | OK, viram as vitrine |
| 10. Canal de protocolo (3 UFs) | RJ, MG e SP anotados, com graus de confiança diferentes | Parcial |
| 11. Fonte oficial do Caminho | Guia prático do Ligue 180 (Ministério das Mulheres) | Cobre parte dos passos |

## Item 1: Painel Ligue 180 (Rede de Atendimento à Mulher)

- **Achei:** a página oficial é https://www.gov.br/mulheres/pt-br/ligue180/painel-da-rede-de-atendimento (publicada em 06/08/2025, modificada em 17/11/2025). Ela só embute um relatório do Power BI público (domínio app.powerbi.com, parâmetro `r=` do relatório). A página do gov.br não traz link para CSV, XLSX ou API. A reportagem oficial do lançamento (fev/2024) cita 2.576 serviços, "por estados e município".
- **Formato:** Power BI público, sem exportação encontrada.
- **Colunas:** não aplicável.
- **Código IBGE:** não verificável.
- **Conclusão:** sem exportação oficial, não usar. Registrar a observação de usabilidade como fato datado. Contato indicado na imprensa oficial para perguntar sobre dados: ligue180@mulheres.gov.br (não testado).

## Item 2: Censo 2022, população por sexo e município

- **Tabela:** SIDRA 9514, "População residente, por sexo, idade e forma de declaração da idade". Confirmada pela API de metadados: nível N6 (município), ano 2022, variável 93 (população residente, pessoas).
- **URL usada:** `https://servicodados.ibge.gov.br/api/v3/agregados/9514/periodos/2022/variaveis/93?localidades=N6[all]&classificacao=2[4,5,6794]|287[100362]|286[113635]`. Classificações: sexo 2 (4 homens, 5 mulheres, 6794 total), idade 287 (100362 total), forma de declaração 286 (113635 total).
- **Formato:** JSON, 2 MB, salvo em `data/raw/sidra_9514_censo2022_sexo_municipios.json`.
- **Código IBGE:** sim, 7 dígitos, no campo `localidade.id`.
- **Conferência:** 5.570 municípios. Soma Brasil: 203.080.756 pessoas, 104.548.325 mulheres, 98.532.431 homens. Nenhum valor não numérico.
- **Observação:** a coluna `PopMun` da MUNIC difere do Censo 2022 em 141 municípios (é outra referência de população). O projeto usa o Censo 2022 para população e porte, e declara isso.

## Item 3: Base_MUNIC_2023.xlsx

- **URL:** https://ftp.ibge.gov.br/Perfil_Municipios/2023/Base_de_Dados/Base_MUNIC_2023.xlsx (22 MB, modificado em 2024-10-31). Existe também a versão .ods.
- **É por município:** sim. Cada aba tem 5.570 linhas, `CodMun` único com 7 dígitos, `UF`, `Mun`, `PopMun`, `Faixa_pop`, `Regiao`.
- **Abas:** Dicionário, Recursos humanos, Assistência Social, Trabalho e Inclusão Produtiva, Segurança Alimentar, Política para Mulheres, Segurança Pública, Direitos Humanos, Primeira Infância.
- **Colunas relevantes** (nomes conferidos no dicionário da própria planilha):

| O que | Aba | Coluna | Valores | Contagem Sim |
|---|---|---|---|---|
| Delegacia especializada no Atendimento à Mulher (existe no município) | Segurança Pública | `MSEG168` | Sim, Não, Não informou, traço | 551 Sim, 3.682 Não, 6 Não informou, 1.331 traço |
| Casa-abrigo ou Serviço de Acolhimento para mulheres em violência | Política para Mulheres | `MPPM20` (quantidade em `MPPM201`, sigilo em `MPPM202`) | Sim, Não | 326 Sim |
| Centro Especializado de Atendimento à Mulher (CEAM) ou Núcleo Integrado (NIAM) | Política para Mulheres | `MPPM24a1` | Sim, Não, Não informou | 1.031 Sim |
| Serviço de atendimento à violência sexual | Política para Mulheres | `MPPM24a2` | idem | 1.095 Sim |
| Centro Integrado de Serviços | Política para Mulheres | `MPPM24a3` | idem | 317 Sim |
| Unidade Móvel de Atendimento à Mulher | Política para Mulheres | `MPPM24a4` | idem | 80 Sim |
| Casa de Acolhimento de Curta Duração | Política para Mulheres | `MPPM24a5` | idem | não contado |
| Organismo executivo de políticas para as mulheres | Política para Mulheres | `MPPM01` | Sim, Não | 1.743 Sim |

- **Regra do traço em `MSEG168`:** o dicionário mostra `MSEG161` (Delegacia de Polícia Civil) e `MSEG1611` ("Nenhuma das citadas"). Os 1.331 traços em `MSEG168` coincidem exatamente com os 1.331 municípios que responderam "Nenhuma das citadas" (`MSEG1611` = Sim) e "traço" em `MSEG161`. Ou seja, o traço significa que a pergunta não se aplica porque o município declarou não ter nenhuma das delegacias listadas. Proposta: tratar o traço como "Não há segundo a fonte", documentar a regra e mostrar na tela "a prefeitura informou que o município não tem delegacia de polícia civil". A confirmação do significado do traço em texto do IBGE (notas da base) não foi encontrada: é uma inferência pelo padrão de salto do questionário, declarada como tal.
- **Ressalva de redação:** o dicionário rotula o bloco de `MPPM24a*` como "Serviços especializados de enfrentamento à violência contra mulheres no estado". Não ficou claro se é serviço do município ou do estado. Vou rotular como "Centro de referência (CEAM ou NIAM)" e confirmar o enunciado no questionário antes de afirmar qualquer coisa.
- **Tabelas de resultados** (agregadas por região, UF e porte, não por município), conforme o índice oficial https://ftp.ibge.gov.br/Perfil_Municipios/2023/Tabelas_de_Resultados/Indice_de_Tabelas.pdf: Tabela 91 e 92 (casas-abrigo e acolhimento, por atividades), 93 e 94 (serviços especializados existentes), 95 e 96 (levantamento de mulheres atendidas) e 109 e 110 (delegacias de polícia por especialidade, 109 por porte e 110 por UF). O palpite do plano (91 a 96 e 109 e 110) estava correto.
- **Conferência cruzada:** com o Censo 2022, a proporção de municípios com delegacia da mulher fica em 5,4% até 100 mil habitantes (FBSP: 5%), 82,7% entre 100 e 500 mil (FBSP: 81%, faixa de definição diferente) e 97,6% acima de 500 mil (FBSP: 98%). Bate com o que a imprensa reporta do FBSP, o que reforça a leitura das colunas.
- **Não há na MUNIC 2023:** patrulha Maria da Penha, juizado ou vara especializada, funcionamento 24h, ou videoconferência. A busca no dicionário por "patrulha", "juizado", "vara", "videoconfer", "Sala Lilás" e "Casa da Mulher Brasileira" só achou patrulhamento policial genérico (MSEG3115, 3813, 3814, 3820). Essas duas linhas do Raio-X (patrulha, juizado) ficam "Sem informação" ou saem do MVP.

## Item 4: Sinesp

- **Página oficial:** https://www.gov.br/mj/pt-br/acesso-a-informacao/dados-abertos/ocorrencias-criminais-sinesp. Diz que os dados vêm do SinespJC e do Sinesp Integração, "unidade de análise Município", e lista indicadores de totais de ocorrências e vítimas (estupro, furto de veículos, homicídio doloso, lesão corporal seguida de morte, roubos).
- **Link da base:** a própria página aponta para https://dados.mj.gov.br/dataset/sistema-nacional-de-estatisticas-de-seguranca-publica. Nesta máquina, o domínio dados.mj.gov.br não resolveu (erro de nome, testado por script e pelo navegador). Não consegui ver formatos nem colunas.
- **Feminicídio:** não encontrei confirmação de um arquivo por município com feminicídio. A listagem de indicadores da página não cita feminicídio.
- **Alternativa não oficial por UF:** o Mapa da Segurança Pública do MJSP (infográficos) traz totais nacionais e por UF. Não testei o formato.
- **Conclusão:** Sinesp fica fora do MVP. O contexto de violência por UF é opcional e só entra se houver arquivo confirmado.

## Item 5: Painel de qualidade de dados da Senasp (Acórdão 999/2026 do TCU)

- **O acórdão existe.** Acórdão 999/2026 do Plenário do TCU, processo TC 014.177/2025-0, sessão de 22/04/2026, relator Benjamin Zymler, auditoria do Sinesp (exercícios 2024 e 2025). Determina à Senasp publicar em 90 dias painel ou relatório público sobre a qualidade dos dados enviados pelos estados. Fontes: notícia do TCU e reportagem (ver docs/fontes.md).
- **O painel existe?** Não confirmado. O Informe Senasp de 03/07/2026 cita o "Painel de Qualidade dos Dados" entre os sistemas da área, mas o trecho não diz se está no ar. Uma ata do MJSP de maio de 2026 menciona possível ampliação do prazo.
- **Resposta curta:** acórdão sim, painel publicado não verificado. O LACUNA (plano B) não é viável por essa via.

## Item 6: Mapa do Acolhimento

- **URL:** https://www.mapadoacolhimento.org/.
- **O que tem:** rede de psicólogas e advogadas voluntárias (a mulher preenche formulário com dados pessoais e sobre a violência) e um "Mapa dos Serviços Públicos da Rede de Enfrentamento à Violência Contra a Mulher" com funcionamento e endereço de delegacias, centros de referência, defensorias, unidades de saúde e assistência, para "encontrar o serviço mais próximo".
- **Busca por município:** a página inicial mostra a busca por serviço mais próximo. Não testei o fluxo completo nem a granularidade municipal.
- **Consequência:** é concorrente do Raio-X no quesito "onde há serviço" e do Caminho no quesito orientação. Entra na lista de parecidos do README. A diferença continua sendo a comparação por porte e o pedido pronto, sem coletar dado de vítima.

## Item 7: salas especializadas e videoconferência nas fontes nacionais

- **MUNIC 2023:** só pergunta "Delegacia especializada no Atendimento à Mulher" (`MSEG168`), sim ou não. Não há sala, núcleo em delegacia comum nem videoconferência.
- **10º Diagnóstico do MJSP (ano-base 2025):** https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/relatorio-10o-diagnostico-nacional-das-unidades-especializadas-em-atendimento-a-mulher-2025.pdf/ (113 páginas, lido). Conta unidades por UF (585 identificadas, 530 respondentes, 282 DEAMs exclusivas e 213 mistas), mas **não traz lista por município** (só gráficos dos municípios com mais unidades). Busca por "telepresencial" e "videoconfer": zero resultados. Traz Salas Lilás: 75 de 530 unidades (14,2%) em conformidade com a Portaria MJSP 911/2025.
- **Conferido no original:** 62 de 282 DEAMs funcionam 24h (22,0%), 214 não (75,9%), 6 não informaram. O número do plano está correto.
- **Consequência para a definição de deserto:** a base nacional mede só delegacia física por município. O site não pode afirmar que a cidade não tem atendimento alternativo. Texto fixo: "Salas especializadas e atendimento por videoconferência não aparecem nas bases nacionais por município".

## Item 9: teste de ponta a ponta com 5 municípios (viram as cidades vitrine)

Cruzamento feito: MUNIC 2023 (Segurança Pública e Política para Mulheres) com Censo 2022 (SIDRA 9514) e coordenadas (kelvins/Municipios-Brasileiros). Cada resultado foi relido direto na planilha original (leitura independente com openpyxl) e coincidiu nos três campos testados.

| Cidade | Porte (Censo 2022) | Habitantes | Mulheres | MUNIC delegacia da mulher | Abrigo ou acolhimento | CEAM ou NIAM | Mais próxima que consta | Mesma faixa na UF | Mesma faixa no Brasil |
|---|---|---|---|---|---|---|---|---|---|
| Lavras do Sul (RS), 4311502 | até 20 mil (7.157 hab., até 10 mil) | 7.157 | 3.610 | Não | Não | Não | Bagé (RS), 61,4 km | 1,5% de 390 | 0,6% de 3.861 |

(Atualização de 20/12/2026, M1: Parazinho (RN) saiu das vitrine porque o valor da delegacia da mulher é traço, que o site mostra como "Sem informação". Ele continua nos testes como caso do traço. Lavras do Sul entrou no lugar, com resposta explícita "Não" na fonte. As distâncias são "cerca de X km em linha reta entre pontos de referência dos municípios".)
| Ivinhema (MS), 5004700 | 20 a 50 mil | 27.821 | 13.908 | Não | Não | Não | Nova Andradina (MS), 49,4 km | 34,6% de 26 | 10,2% de 1.053 |
| Camocim (CE), 2302602 | 50 a 100 mil | 62.326 | 32.025 | Não | Não | Sim | Parnaíba (PI), 102,3 km | 13,8% de 29 | 44,7% de 338 |
| Nova Friburgo (RJ), 3303401 | 100 a 500 mil | 189.939 | 99.153 | Sim | Não | Sim | não se aplica | 41,7% de 24 | 82,7% de 278 |
| Porto Alegre (RS), 4314902 | mais de 500 mil | 1.332.845 | 719.538 | Sim | Sim | Sim | não se aplica | 100% de 1 | 97,6% de 41 |

- **Limite honesto:** "conferido à mão" aqui significa conferir o pipeline contra a célula da fonte. Não é verificação de que a delegacia existe hoje. Para Camocim, a menção de Parnaíba como município com delegacia da mulher é coerente com o 10º Diagnóstico, que lista Parnaíba entre os municípios com duas unidades especializadas. Verificação no mundo real (ligar para a prefeitura ou consultar a Polícia Civil) fica para a amiga policial.
- **Distância (linha reta, haversine entre coordenadas dos municípios):** mediana de 39,0 km até a delegacia da mulher mais próxima que consta, entre municípios até 100 mil habitantes que não constam. Mediana por faixa de porte da MUNIC: 37,3 km (até 5 mil), 38,7 (5 a 10 mil), 40,9 (10 a 20 mil), 40,4 (20 a 50 mil), 33,4 (50 a 100 mil), 12,5 (100 a 500 mil). Número do pitch só depois de revisado no M1.
- **Coordenadas:** kelvins/Municipios-Brasileiros (MIT), https://raw.githubusercontent.com/kelvins/Municipios-Brasileiros/main/csv/municipios.csv, 5.571 linhas (uma a mais que o IBGE: 5101837 Boa Esperança do Norte, não existe no IBGE de 2022). O arquivo não documenta se a coordenada é da sede ou do centroide. Fonte oficial de coordenadas da sede não foi encontrada neste M0. Declarar no método.
- **Pedido de rascunho com dados reais (Camocim, CE, enviado à Secretaria da Segurança Pública e Defesa Social do estado):**

> Assunto: Pedido de informação sobre a rede de atendimento à mulher em situação de violência em Camocim (CE)
>
> À Secretaria da Segurança Pública e Defesa Social do Estado do Ceará e Delegacia-Geral da Polícia Civil,
>
> Na qualidade de cidadã, com base na Lei de Acesso à Informação (Lei 12.527/2011), solicito as informações abaixo.
>
> Contexto. Segundo a prefeitura, em 2023 (IBGE, MUNIC 2023), o município de Camocim (CE), com 62.326 habitantes, dos quais 32.025 mulheres (Censo 2022), não consta com delegacia especializada no atendimento à mulher. O município mais próximo que consta com delegacia da mulher na mesma fonte é Parnaíba (PI), a cerca de 102 km em linha reta entre as sedes. Entre as cidades de 50 a 100 mil habitantes no Ceará, 13,8% (4 de 29) constam com delegacia da mulher, e no Brasil 44,7%. A Lei 14.541/2023 determina o funcionamento 24 horas das delegacias da mulher e, onde não houver, a prioridade de atendimento da mulher por agente feminina especializada.
>
> Perguntas: 1. Como é feito hoje o atendimento de mulheres em situação de violência na delegacia que atende o município? Há agente feminina e espaço reservado? 2. Qual o canal oficial para a mulher registrar ocorrência e solicitar medida protetiva de urgência? 3. Qual o horário de funcionamento da unidade que atende o município e qual a unidade especializada mais próxima? 4. Há previsão de ampliar a rede no município ou na região, por exemplo com sala especializada, videoconferência com unidade especializada ou capacitação da equipe local? Existe cronograma?
>
> Solicitações (peço que o órgão avalie e informe o que for viável): divulgar o canal e o horário da unidade que atende o município; informar se há agente feminina e espaço reservado e, se não houver, avaliar a implantação; avaliar sala especializada ou videoconferência; avaliar a capacitação da equipe local.
>
> Solicito resposta por escrito, no prazo do art. 11 da Lei 12.527/2011 (20 dias, prorrogáveis por mais 10 mediante justificativa). Os dados acima são oficiais e podem estar desatualizados. Peço que o órgão corrija o que estiver defasado.
>
> Atenciosamente, [seu nome] [contato] [data]

  Os percentuais de 13,8% (4 de 29) e 44,7% (151 de 338) vêm do cálculo preliminar deste M0 e serão refeitos pelo pipeline no M1. Nome exato do órgão no Ceará: não confirmado, conferir antes de qualquer uso real.

## Item 10: canal de protocolo do pedido LAI em três estados

Sem inventar URL: o que está abaixo foi lido em páginas oficiais ou citado por elas.

| UF | Canal | Como foi achado | Confiança |
|---|---|---|---|
| RJ | e-SIC (pedidos de acesso à informação) e Fala.BR (ouvidoria) | Manual do Usuário Fala.BR e e-SIC da Secretaria de Estado de Planejamento e Gestão do RJ: https://www.rj.gov.br/planejamento/sites/default/files/arquivos_paginas/Manual%20do%20Usu%C3%A1rio%20Fala.BR%20e%20E_SIC.pdf | Média (manual, não li a página do sistema) |
| MG | e-SIC no portal de acesso à informação do estado | Página oficial do Governo de Minas aponta o link https://acessoainformacao.mg.gov.br/sistema/site/index.aspx (texto do link: "e-SIC"), e o Portal da Transparência https://www.transparencia.mg.gov.br/ tem "Serviço de Acesso à Informação" | Média (li os links, não abri o sistema) |
| SP | Fala.SP (fala.sp.gov.br) | Página da Secretaria de Meio Ambiente, Infraestrutura e Logística (semil.sp.gov.br/sic-servico-de-informacoes-ao-cidadao/) indica o Fala.SP e o prazo de 20 dias mais 10. Não abri a página do próprio Fala.SP | Baixa a média (fonte secundária do próprio governo) |

- Fica valendo o texto do site: procurar "Acesso à Informação" ou "e-SIC" ou "Fala.BR" no site do órgão, porque o art. 45 da Lei 12.527/2011 permite regras próprias de estados e municípios. O Fala.BR da CGU é o canal do Poder Executivo federal e é oferecido a estados e municípios pelo módulo de acesso à informação (página da CGU, 2020).
- Aviso aos usuários que o pedido pode ser publicado, então evitar dados pessoais no campo de descrição (orientação da Semil, SP).

## Item 11: fonte oficial para o Caminho

- **Fonte encontrada:** Ministério das Mulheres, "Guia prático: Ligue 180, Central de Atendimento à Mulher", PDF de 20 páginas, https://www.gov.br/mulheres/pt-br/central-de-conteudos/publicacoes/guia-pratico-ligue-180_versao_defeso_eleitoral.pdf/@@display-file/file (data de publicação do guia não identificada, arquivo com sufixo "versão defeso eleitoral").
- **O que o guia confirma (lido no texto do PDF):**

| Afirmação do Caminho | Confirmada? | Trecho |
|---|---|---|
| Ligue 190 em emergência | Sim | "Em casos de urgência/emergência, acione imediatamente: 190 (Polícia Militar); 197 (Polícia Civil); 192 (Samu) ou 193 (Bombeiros), se estiver ferida; Ou procure a delegacia mais próxima." |
| Ligue 180, 24h, todos os dias | Sim | "O Ligue 180 funciona 24 horas por dia, nos sete dias da semana" |
| WhatsApp oficial do 180 | **Sim: +55 (61) 99610-0180** | Também confirmado na página https://www.gov.br/mulheres/pt-br/ligue180 ("(61) 9610-0180", forma abreviada). Pode-se fechar o item pendente do plano |
| Pode procurar delegacia especializada **ou delegacia comum** para registrar e pedir medida protetiva | Sim | "Como solicitar uma Medida Protetiva? 1. Procurar uma DEAM ou uma delegacia comum; 2. Registrar um Boletim de Ocorrência; 3. Solicitar a Medida Protetiva diretamente à polícia ou ao juiz no Fórum" |
| Prazo de 48h | Sim, com cuidado | "O pedido será analisado com urgência e pode ser concedido em até 48 horas." Usar "pode ser concedido em até 48 horas", não "em 48 horas" |
| O que dizer ao chegar, o que levar | Não confirmado | Não achei no guia a frase de abertura sugerida no protótipo nem a lista do que levar |
| "Ligue antes de ir" | Não está no guia | Orientação nossa de cautela, não atribuir ao guia |

- **Atenção:** o mesmo guia recomenda "apagar o histórico da chamada ou conversa" depois do contato com o 180. O site não deve repetir isso: não prometemos apagar rastros, e o botão Sair rápido não apaga histórico. O Caminho deve dizer só o que for verdadeiro.
- **Outra fonte candidata (não aberta):** Cartilha das mulheres do CNJ (https://renovajud.cnj.jus.br/images/uploads/Cartilha%20das%20mulheres.pdf). O servidor devolveu 403 ao script, então não li. Precisa ser aberta pelo navegador antes de citar.
- **Polícia Civil do Paraná** diz que o BO pode ser feito em qualquer delegacia do estado (procedimento estadual, não regra nacional). Não usar como regra nacional.
- **Conclusão:** o Caminho mínimo (190, 180 com WhatsApp, "delegacia especializada ou comum", BO, medida protetiva, 48h) tem fonte oficial. "O que dizer" e "o que contar" saem do texto ou ficam como orientação do próprio 180.

## Contradições entre o plano e as regras oficiais

1. **Pitch e bibliografia:** as regras exigem tudo em `docs/perguntas-projeto.md` (resposta 4 com o pitch e seção Bibliografia, fichas B1, B2, com título, autor, publicação, link, data de acesso, informação usada e onde foi usada). O plano manda para `PITCH-REDE-PROMETIDA.md` e `docs/fontes.md`. Solução: fontes.md continua como inventário vivo, e a bibliografia final é gerada em perguntas-projeto.md.
2. **Commit entregue:** as regras exigem link do commit, e este computador não tem git. Instalar antes de qualquer commit.
3. **Travessões nos modelos oficiais:** os templates usam travessão em títulos. A nossa regra os proíbe, e o assunto do e-mail é a única exceção. Adaptar os títulos.
4. **Dados fictícios do protótipo:** as regras permitem dado fictício só se claramente identificado. O protótipo já rotula como fictício, mas o site final deve usar só dados reais.
5. **Protótipo abre wa.me:** o botão "Compartilhar o site" navega para domínio de terceiro. Trocar por "copiar texto".
6. **Números de imprensa:** FBSP e CNJ foram lidos em cobertura de imprensa, e a bibliografia oficial pede fonte primária. A conferência dos 62 de 282 já foi feita no original (10º Diagnóstico).
7. **Interno ao plano, não às regras:** o protótipo é uma página com hash e a arquitetura pede páginas com `?c=CODIGO_IBGE`. O M2 segue o visual do protótipo, com a rota da arquitetura.
8. **Plano diz "tabelas 91 a 96 e 109 e 110":** confirmado. **Plano diz que `MSEG168`/MUNIC cobrem "patrulha" e "juizado":** não cobrem.
9. **Nenhuma contradição que cause desclassificação foi encontrada.**

## Pendências para o M1 (aguardando sua resposta)

- Escolha: aceitar as cinco cidades vitrine acima ou trocar alguma.
- Escolha: tratar traço como "Não há segundo a fonte" (recomendado, com nota visível) ou "Sem informação".
- Instalar git.
- Abrir a Cartilha do CNJ pelo navegador para o Caminho.
- Linhas patrulha e juizado: "Sem informação" fixa ou retirar do Raio-X.
