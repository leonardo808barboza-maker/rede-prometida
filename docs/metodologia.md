# Metodologia (versão do M0, cresce a cada marco)

## O que o projeto mostra e o que não mostra

O projeto mostra o que uma fonte oficial registra sobre a rede de proteção à mulher em cada município e compara cidades do mesmo porte. Não afirma que uma delegacia reduz crime, não diz que uma cidade é segura ou perigosa, não faz ranking e não afirma que uma cidade sem delegacia da mulher descumpre a lei (a Lei 14.541/2023 não exige uma por município).

## Fontes dos dados

Ver `docs/fontes.md`. No M0, as fontes do dataset são a MUNIC 2023 (IBGE), o Censo 2022 (SIDRA 9514) e as coordenadas do repositório kelvins/Municipios-Brasileiros.

## Regras de classificação de status (delegacia da mulher)

Coluna de origem: `MSEG168`, "Delegacia especializada no Atendimento à Mulher", pergunta "Existe no município", MUNIC 2023, respondida pela prefeitura.

| Valor na MUNIC | Status no site | Texto |
|---|---|---|
| Sim | Tem (segundo a fonte) | "Segundo a prefeitura, em 2023, o município tem delegacia da mulher" |
| Não | Não há segundo a fonte | "Segundo a prefeitura, em 2023, o município não tem delegacia da mulher" |
| traço | **Sem informação**, com nota visível | Ver "O traço em MSEG168" abaixo |
| Não informou | Sem informação | "A fonte oficial não traz informação" |

### O traço em MSEG168 (decisão de 20/12/2026)

Regra definida pelo autor do projeto: se a fonte definir o traço como "não" ou como "não se aplica porque a pergunta anterior foi não", mostrar "Não há segundo a fonte"; se a definição for outra ou não existir, mostrar "Sem informação".

- **O que a fonte define:** nada. Em `Base_MUNIC_2023.xlsx`, aba "Dicionário" (1.466 linhas), busquei por "não se aplica", "sinal convencional", "legenda", "salto", "quando a resposta" e "se a resposta" e não há nenhuma ocorrência. Nem o dicionário nem a base trazem legenda para o traço. Não achei nota técnica do IBGE que o defina.
- **Onde está a pergunta:** a mesma aba, linhas 703 a 714: linha 703 "Existe no município:", linha 704 `MSEG161` Delegacia de Polícia Civil, linha 711 `MSEG168` Delegacia especializada no Atendimento à Mulher, linha 714 `MSEG1611` "Nenhuma das citadas". É uma lista de marcação, e não uma pergunta que se pula por resposta "não" anterior.
- **O que os dados mostram:** os 1.331 traços de `MSEG168` coincidem exatamente com os 1.331 municípios que marcaram "Nenhuma das citadas" (`MSEG1611` igual a Sim), e nesses municípios todas as linhas `MSEG161` a `MSEG1610` são traço. Isso é um padrão observado, não uma definição do IBGE.
- **Decisão:** como a definição não existe na fonte, vale a regra da segunda hipótese: "Sem informação". A nota exibida na cidade diz que a prefeitura marcou "Nenhuma das citadas" e que o dicionário não define o traço. O caso que valeu foi o de **definição inexistente**.
- **Traços por faixa de porte da própria MUNIC (`Faixa_pop`):** até 5.000 habitantes: 727. De 5.001 a 10.000: 426. De 10.001 a 20.000: 171. De 20.001 a 50.000: 7. Acima de 50.000: 0. Total: 1.331.
- **Efeito:** nesses 1.331 municípios o site não classifica a delegacia da mulher como "Não há". Eles aparecem como "Sem informação", e o cartão de delegacia mais próxima continua sendo calculado. Se o IBGE esclarecer o traço, a mudança é de uma linha em `pipeline/build.py` (função `classificar`).

Nunca se escreve "não tem" como fato. Ausência na base não prova ausência do serviço: um serviço pode estar em outro município e atender a região, e salas especializadas ou videoconferência não aparecem nas bases nacionais por município.

## Outros serviços do Raio-X

- Casa-abrigo ou acolhimento: `MPPM20` (a pergunta junta casa-abrigo e serviço de acolhimento do SUAS).
- Centro de referência: `MPPM24a1` (CEAM ou NIAM). Enunciado do bloco no dicionário fala "no estado"; confirmar antes de afirmar se é serviço do município.
- Patrulha Maria da Penha e juizado: a MUNIC 2023 não pergunta. Ficam "Sem informação".
- Funcionamento 24h: só existe por UF no 10º Diagnóstico do MJSP. Não se afirma 24h por município.

## População e porte

População e população feminina do Censo 2022 (SIDRA 9514). A coluna `PopMun` da MUNIC não é usada: ela difere do total do Censo 2022 em **141 dos 5.570 municípios** (a MUNIC usa outra referência de população; exemplos: São Miguel do Guaporé, RO, 20.746 na MUNIC contra 21.635 no Censo; Abel Figueiredo, PA, 7.030 contra 6.136). Nos outros 5.429 os valores coincidem. A diferença muda o porte de poucos municípios que ficam perto de um limite de faixa. Faixas de porte, com limite superior inclusivo como na MUNIC: até 20 mil, 20 a 50 mil, 50 a 100 mil, 100 a 500 mil, mais de 500 mil (sobre a população do Censo 2022). Taxas em cidades pequenas são instáveis e não há ranking.

## Delegacia da mulher mais próxima

Para cada município que não consta com delegacia da mulher, o município mais próximo que consta (`MSEG168` igual a Sim), pela distância em linha reta (fórmula de haversine, raio 6.371,0088 km) entre as coordenadas dos municípios. É um fato de cobrança, não uma rota: "não é o trajeto, ligue antes".

**Texto no site e no pedido:** "cerca de X km em linha reta entre pontos de referência dos municípios". Não se escreve "entre as sedes", porque o repositório de coordenadas (kelvins/Municipios-Brasileiros) não documenta se o ponto é a sede ou o centroide. Quando isso for confirmado, o texto pode mudar.

Resultado (M1): mediana de 39,0 km entre os 4.970 municípios até 100 mil habitantes que não constam com delegacia da mulher (inclui os de traço). Por porte: até 20 mil 39,0 km; 20 a 50 mil 40,4; 50 a 100 mil 33,4; 100 a 500 mil 12,5; mais de 500 mil 6,2 (ver `site/data/resumo.json`). Número do pitch só depois de revisado.

## Comparação por porte: denominador (decisão de 20/12/2026)

Os percentuais de "cidades da mesma faixa com delegacia da mulher" usam como denominador **só as cidades com informação na fonte** (Tem ou Não há). "Sem informação" fica fora da conta e o n de cada faixa é mostrado no site, em duas cifras: com informação e total. Motivo: contar "sem informação" como "não há" seria tratar ausência de dado como ausência de serviço.

| Faixa | Municípios | Tem | Não há | Sem informação | n com informação | % com delegacia (só com informação) | % se sem informação contasse como "não há" |
|---|---|---|---|---|---|---|---|
| até 20 mil | 3.861 | 23 | 2.513 | 1.325 | 2.536 | 0,9% | 0,6% |
| 20 a 50 mil | 1.052 | 107 | 934 | 11 | 1.041 | 10,3% | 10,2% |
| 50 a 100 mil | 338 | 151 | 187 | 0 | 338 | 44,7% | 44,7% |
| 100 a 500 mil | 278 | 230 | 48 | 0 | 278 | 82,7% | 82,7% |
| mais de 500 mil | 41 | 40 | 0 | 1 | 40 | 100,0% | 97,6% |
| até 100 mil (soma) | 5.251 | 281 | 3.634 | 1.336 | 3.915 | 7,2% | 5,4% |

**Comparação com o FBSP** (5% das cidades de até 100 mil habitantes com delegacia da mulher, lido em imprensa, fonte primária ainda a conferir): com "sem informação" contado no total, 5,4%, que bate com o 5%. Com o denominador desta seção, 7,2%, que **diverge** do 5%. A diferença vem dos 1.336 municípios sem informação (1.331 de traço), que são cidades muito pequenas que declararam não ter delegacia nenhuma; tirá-los do denominador infla o percentual. Por isso o site mostra as duas cifras e o n, e nenhuma delas é ranking.

## Reproduzir

```powershell
python -m pip install -r requirements.txt
python -m pipeline.build      # baixa as fontes para data/raw (pipeline/download.py) e gera site/data
python -m pytest
```

`data/raw` fica fora do Git. `pipeline/download.py` baixa a MUNIC 2023 da URL oficial do IBGE, o Censo 2022 da API SIDRA e as coordenadas do repositório kelvins.

## Colunas de `site/data/csv/municipios.csv`

| Coluna | Significado |
|---|---|
| `cod_ibge` | Código IBGE do município, 7 dígitos |
| `municipio`, `uf` | Nome e sigla da UF |
| `pop_total_censo2022`, `pop_feminina_censo2022` | Censo 2022, SIDRA 9514 |
| `faixa_porte` | Faixa de porte pelo Censo 2022 |
| `delegacia_mulher` | `tem`, `nao_ha` ou `sem_info` (segundo a MUNIC 2023, `MSEG168`). `nao_ha` quer dizer "não há, segundo a fonte", nunca "não existe" |
| `delegacia_mulher_valor_munic` | Valor original da MUNIC: Sim, Não, Não informou ou traço |
| `casa_abrigo_ou_acolhimento` | `MPPM20` |
| `centro_referencia_ceam_niam` | `MPPM24a1` |
| `patrulha_maria_da_penha`, `juizado_especializado` | Sempre `sem_info`: a MUNIC 2023 não pergunta |
| `servicos_com_informacao_de_3` | Selo de cobertura: quantos dos 3 serviços que a fonte pergunta têm resposta |
| `mais_proxima_*` | Município mais próximo que consta com delegacia da mulher, e `mais_proxima_km_linha_reta` entre pontos de referência dos municípios |
| `pct_mesma_faixa_na_uf_com_delegacia`, `n_municipios_mesma_faixa_na_uf`, `pct_mesma_faixa_no_brasil_com_delegacia` | Comparação por porte. O denominador inclui os municípios `sem_info` |
| `latitude`, `longitude` | Coordenadas do repositório kelvins |
| `fonte_rede`, `ano_fonte_rede`, `fonte_populacao` | Fonte e ano |

## Cidades vitrine

Lavras do Sul (RS), Ivinhema (MS), Camocim (CE), Nova Friburgo (RJ) e Porto Alegre (RS), uma por porte. Valores conferidos contra a planilha original e fixados em `tests/test_pipeline.py`. A conferência compara o pipeline com a célula da fonte; não prova que o serviço exista hoje.

## Comparação por porte

Percentual de municípios da mesma faixa de porte que constam com delegacia da mulher, na UF e no Brasil. Resultado preliminar nacional: 0,6% (até 20 mil), 10,2% (20 a 50 mil), 44,7% (50 a 100 mil), 82,7% (100 a 500 mil), 97,6% (mais de 500 mil). Em municípios até 100 mil habitantes, 5,4%, coerente com os 5% divulgados pelo FBSP.

## Limites conhecidos (M0)

1. A MUNIC é respondida pela prefeitura, e a delegacia da mulher é equipamento estadual.
2. Dado de 2023, pode estar desatualizado.
3. Só delegacia física por município. Sem sala especializada, videoconferência ou 24h por município.
4. O significado do traço em `MSEG168` é inferido do salto do questionário.
5. Coordenadas de fonte não oficial.
6. A conferência das cidades vitrine compara o resultado do pipeline com a célula da planilha. Não prova a existência atual do serviço.

## Uso de inteligência artificial

O projeto foi planejado e desenvolvido com apoio do Claude (Anthropic). O site não usa IA: o pedido de informação é um modelo fixo.


## O pedido de informação (M3)

`site/oficio.html?c=CODIGO_IBGE` gera, no navegador, um **modelo fixo** de pedido de acesso à informação (Lei 12.527/2011), sem IA e sem enviar nada a servidor. Estrutura: assunto, destinatário, papel de quem pede, contexto com os números do município (população e população feminina do Censo 2022, o que a MUNIC 2023 registra, "cerca de X km em linha reta entre pontos de referência dos municípios" até a delegacia da mulher mais próxima que consta, comparação por porte com n), perguntas, solicitações, prazo do art. 11, aviso de dados possivelmente defasados. O topo diz qual instrumento é (pedido de acesso à informação, e não ofício, requerimento de vereador ou ouvidoria) e manda conferir o destinatário.

**Regra de competência (destinatário):**

| Assunto | Destinatário | Base |
|---|---|---|
| Delegacia da mulher, agente feminina, horário e canal de ocorrência | Secretaria de Segurança Pública do Estado e Delegacia-Geral da Polícia Civil | Delegacia é equipamento estadual |
| Centro de referência, casa-abrigo, patrulha municipal | Prefeitura (Secretaria da Mulher ou de Assistência Social) | Serviços municipais |
| Juizado ou vara especializada, prazo de medida protetiva | Tribunal de Justiça do Estado (no DF, TJDFT) | Poder Judiciário |

Dúvida de direcionamento (serviço dividido entre Estado e prefeitura): o texto manda "confira o destinatário antes de enviar". Esta regra ainda não foi validada por pessoa da área (policial ou jurista). O pedido nunca pede só uma delegacia nova: pergunta por agente feminina e sala reservada, sala com videoconferência, capacitação e atendimento regional. Canal de protocolo: o site manda procurar "Acesso à Informação", "e-SIC" ou "Fala.BR" no site do órgão (art. 45 permite regras próprias), sem inventar URL.


A conferência feita à mão (M4): na base usada pelo site, pelo menos 281 de 5.251 cidades até 100 mil informaram ter delegacia da mulher, segundo a prefeitura em 2023 (5,4%); 3.634 informaram que não têm e 1.336 não informaram. A fórmula pública do site usa esse texto, com os três números, em vez de um percentual isolado.

## Selo de cobertura

O selo "Cobertura da fonte: X de 3" conta só os três serviços que a MUNIC 2023 pergunta: delegacia da mulher, casa-abrigo ou acolhimento e centro de referência. Atendimento alternativo, patrulha Maria da Penha e juizado ficam fora da conta, porque a fonte não pergunta sobre eles. O selo mostra quantos têm resposta na fonte, e não quantos existem na cidade. O texto explicativo aparece na página de cada cidade.

## Gráfico por porte e linhas da página da cidade (rodada final)

- **Gráfico da página inicial:** barras empilhadas por porte (até 100 mil, 100 a 500 mil, mais de 500 mil) com "Tem", "Não há segundo a fonte" e "Sem informação", lidas de `site/data/resumo.json`. Cada barra soma 100% das cidades da faixa. Aqui "Sem informação" fica visível, então o percentual de "Tem" até 100 mil é 281 de 5.251 (5,4%). Nas comparações da página de cada cidade, "Sem informação" fica fora do denominador (7,2%).
- **Fórmulas, com exemplo real** (também em `metodologia.html`): percentual na faixa = Tem ÷ (Tem + Não há). Faixa de 50 a 100 mil no Brasil: 151 ÷ (151 + 187) = 44,7%. Até 100 mil: 281 ÷ (281 + 3.634) = 7,2%, e o piso 281 ÷ 5.251 = 5,4%.
- **Linhas da página da cidade:** só os três serviços que a MUNIC 2023 pergunta têm linha (delegacia da mulher, casa-abrigo ou acolhimento, centro de referência). Atendimento alternativo, patrulha e juizado viraram uma nota, porque três linhas sempre "Sem informação" confundiam a leitura. O CSV da cidade continua listando as seis linhas.

## Primeira tela e layout de computador

- A primeira tela diz o que o site é antes dos botões e mostra, no computador (a partir de 900 px), três barras com os números do FBSP (5%, 81% e 98%). São os mesmos da seção das 100 bolinhas.
- A linha "Na base usada por este site: pelo menos 281 de 5.251 cidades" saiu da página inicial. O número continua no gráfico por porte, na página de método e neste documento.
- A barra de emergência usa vermelho só no 190. O botão Sair rápido não apaga o histórico do navegador.

