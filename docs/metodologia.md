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
| traço | Não há segundo a fonte, com nota | A pergunta foi pulada porque a prefeitura respondeu que o município não tem nenhuma das delegacias listadas (`MSEG1611`). Inferência pelo padrão de salto, a confirmar |
| Não informou | Sem informação | "A fonte oficial não traz informação" |

Nunca se escreve "não tem" como fato. Ausência na base não prova ausência do serviço: um serviço pode estar em outro município e atender a região, e salas especializadas ou videoconferência não aparecem nas bases nacionais por município.

## Outros serviços do Raio-X

- Casa-abrigo ou acolhimento: `MPPM20` (a pergunta junta casa-abrigo e serviço de acolhimento do SUAS).
- Centro de referência: `MPPM24a1` (CEAM ou NIAM). Enunciado do bloco no dicionário fala "no estado"; confirmar antes de afirmar se é serviço do município.
- Patrulha Maria da Penha e juizado: a MUNIC 2023 não pergunta. Ficam "Sem informação".
- Funcionamento 24h: só existe por UF no 10º Diagnóstico do MJSP. Não se afirma 24h por município.

## População e porte

População e população feminina do Censo 2022 (SIDRA 9514). A coluna `PopMun` da MUNIC difere do Censo em 141 municípios e não é usada. Faixas de porte: até 20 mil, 20 a 50 mil, 50 a 100 mil, 100 a 500 mil, mais de 500 mil (sobre a população do Censo 2022). Taxas em cidades pequenas são instáveis e não há ranking.

## Delegacia da mulher mais próxima

Para cada município que não consta com delegacia da mulher, o município mais próximo que consta (`MSEG168` igual a Sim), pela distância em linha reta (fórmula de haversine, raio 6.371,0088 km) entre as coordenadas dos municípios. É um fato de cobrança, não uma rota: "não é o trajeto, ligue antes". Limite: as coordenadas vêm de repositório aberto que não documenta se são da sede ou do centroide.

Resultado preliminar do M0: mediana de 39,0 km entre municípios até 100 mil habitantes que não constam com delegacia da mulher.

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
