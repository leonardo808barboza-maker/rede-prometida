# Fontes (inventário vivo)

Cada fonte tem título, instituição, URL, data de acesso e o que foi usado. A bibliografia final, no formato oficial B1, B2 e assim por diante, será gerada a partir desta lista em `docs/perguntas-projeto.md`. Todas as datas de acesso abaixo são 20/12/2026.

## Dados usados no projeto

| Id | Título | Instituição | URL | Acesso | O que foi usado |
|---|---|---|---|---|---|
| F1 | Pesquisa de Informações Básicas Municipais (MUNIC) 2023, Base_MUNIC_2023.xlsx | IBGE | https://ftp.ibge.gov.br/Perfil_Municipios/2023/Base_de_Dados/Base_MUNIC_2023.xlsx | 20/12/2026 | Colunas `MSEG168` (delegacia especializada no atendimento à mulher), `MPPM20` (casa-abrigo ou acolhimento), `MPPM24a1` (CEAM ou NIAM), `MPPM01`; código IBGE e UF. Arquivo local: `data/raw/Base_MUNIC_2023.xlsx` (fora do Git) |
| F2 | MUNIC 2023, Índice de Tabelas de Resultados | IBGE | https://ftp.ibge.gov.br/Perfil_Municipios/2023/Tabelas_de_Resultados/Indice_de_Tabelas.pdf | 20/12/2026 | Confirmação dos números de tabela 91 a 96, 109 e 110 |
| F3 | Censo Demográfico 2022, tabela 9514: População residente, por sexo, idade e forma de declaração da idade | IBGE, SIDRA | https://servicodados.ibge.gov.br/api/v3/agregados/9514/periodos/2022/variaveis/93?localidades=N6[all]&classificacao=2[4,5,6794]\|287[100362]\|286[113635] | 20/12/2026 | População feminina, masculina e total por município. Arquivo local: `data/raw/sidra_9514_censo2022_sexo_municipios.json` |
| F4 | Municípios Brasileiros (latitude e longitude), licença MIT | Kelvin S. do Prado (GitHub) | https://github.com/kelvins/Municipios-Brasileiros (arquivo `csv/municipios.csv`) | 20/12/2026 | Coordenadas para a distância em linha reta. Origem das coordenadas não documentada pelo autor. Arquivo local: `data/raw/kelvins_municipios.csv` |
| F5 | 10º Diagnóstico Nacional das Unidades de Polícia Civil Especializadas no Atendimento às Mulheres, ano-base 2025 | Ministério da Justiça e Segurança Pública | https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/estatistica/download/relatorio-10o-diagnostico-nacional-das-unidades-especializadas-em-atendimento-a-mulher-2025.pdf/ | 20/12/2026 | 62 de 282 DEAMs com plantão 24h (22,0%); 585 unidades identificadas, 530 respondentes; Salas Lilás (75 de 530) |

## Textos legais

| Id | Título | URL | Acesso | O que foi usado |
|---|---|---|---|---|
| L1 | Lei 14.541/2023 | https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14541.htm | 20/12/2026 | Art. 3º, caput (funcionamento ininterrupto) e art. 4º (prioridade de agente feminina onde não há delegacia da mulher). Texto lido no Planalto |
| L2 | Lei 12.527/2011 (Lei de Acesso à Informação) | https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm | 20/12/2026 | Art. 11, §§ 1º e 2º (20 dias mais 10), art. 15 (recurso em 10 dias) e art. 45 (regras próprias de estados e municípios). Texto lido no Planalto |

## Orientação (Caminho)

| Id | Título | Instituição | URL | Acesso | O que foi usado |
|---|---|---|---|---|---|
| O1 | Guia prático: Ligue 180, Central de Atendimento à Mulher | Ministério das Mulheres | https://www.gov.br/mulheres/pt-br/central-de-conteudos/publicacoes/guia-pratico-ligue-180_versao_defeso_eleitoral.pdf/@@display-file/file | 20/12/2026 | 190, 197, 192 e 193 em urgência; Ligue 180 24h; WhatsApp +55 (61) 99610-0180; "delegacia especializada ou delegacia comum"; passos da medida protetiva; "até 48 horas" |
| O2 | Ligue 180 (página do serviço) | Ministério das Mulheres | https://www.gov.br/mulheres/pt-br/ligue180 | 20/12/2026 | Funcionamento do 180, WhatsApp, link do Painel da Rede de Atendimento |

## Observados, não usados como dado

| Id | Título | URL | Acesso | Observação |
|---|---|---|---|---|
| X1 | Painel da Rede de Atendimento (Painel Ligue 180) | https://www.gov.br/mulheres/pt-br/ligue180/painel-da-rede-de-atendimento | 20/12/2026 | Power BI embutido, sem exportação oficial encontrada. Não raspado. Observação datada para o README: em 20/12/2026 o painel é um relatório Power BI e a página não oferece download da lista |
| X2 | Ocorrências Criminais, Sinesp | https://www.gov.br/mj/pt-br/acesso-a-informacao/dados-abertos/ocorrencias-criminais-sinesp | 20/12/2026 | Página lida. O link da base (dados.mj.gov.br) não resolveu em 20/12/2026 |
| X3 | Acórdão 999/2026, Plenário, TCU (TC 014.177/2025-0), auditoria do Sinesp | https://portal.tcu.gov.br/imprensa/noticias/tribunal-avalia-sistema-que-armazena-boletins-de-ocorrencia-do-pais | 20/12/2026 | Determinação de painel de qualidade de dados em 90 dias. Publicação do painel não confirmada |
| X4 | Mapa do Acolhimento | https://www.mapadoacolhimento.org/ | 20/12/2026 | Concorrente: mapa de serviços públicos e rede de voluntárias |
| X5 | Manual do Usuário Fala.BR e e-SIC (RJ) | https://www.rj.gov.br/planejamento/sites/default/files/arquivos_paginas/Manual%20do%20Usu%C3%A1rio%20Fala.BR%20e%20E_SIC.pdf | 20/12/2026 | Canal LAI do Rio de Janeiro (via busca) |
| X6 | Serviço de Informação ao Cidadão, Governo de Minas | https://www.mg.gov.br/gabinetemilitar/pagina/servico-de-informacao-ao-cidadao | 20/12/2026 | Aponta o e-SIC em https://acessoainformacao.mg.gov.br/sistema/site/index.aspx |
| X7 | SIC, Secretaria de Meio Ambiente, Infraestrutura e Logística (SP) | https://semil.sp.gov.br/sic-servico-de-informacoes-ao-cidadao/ | 20/12/2026 | Aponta o Fala.SP (fala.sp.gov.br) como canal LAI do Estado de São Paulo (via busca) |

## Ainda a obter na fonte primária (números do plano lidos em imprensa)

FBSP, Retrato dos Feminicídios (50%, 41%, 5%, 3%, 27,1%, 81%, 98%, taxas 1,7, 1,2 e 1,1, 1.568 feminicídios); CNJ (números conferidos em 20/12/2026, ver B8 e B15 em docs/perguntas-projeto.md); Caderno do MJSP sobre as DEAMs; Cartilha das mulheres do CNJ. Nenhum desses números entra no site antes de conferido no original.

## Observações do M2 (20/12/2026)

- Números nacionais da página inicial (FBSP, CNJ, MJSP) seguem o protótipo e foram lidos em imprensa ou relatório secundário: conferir na fonte primária antes da entrega.
- O Caminho (`caminho.html`) usa só o que o Guia prático do Ligue 180 (Ministério das Mulheres) sustenta: 190, 180, WhatsApp +55 (61) 99610-0180, delegacia da mulher ou comum, boletim de ocorrência, medida protetiva e prazo de 48 horas. Passos sem fonte oficial do protótipo ("o que dizer", "o que guardar") foram retirados.

## Observações do M3 (20/12/2026)

- Prazos e recurso do pedido: Lei 12.527/2011, art. 11 (20 dias, prorrogáveis por mais 10), art. 15 (recurso em 10 dias) e art. 45 (regras próprias de estados e municípios), conferidos no texto da lei em 20/12/2026.
- Atendimento por agente feminina onde não há delegacia da mulher e funcionamento 24 horas: Lei 14.541/2023.
- Afirmações sobre Salas DDM de São Paulo e Plantão Digital de Minas não foram usadas no texto do pedido, porque falta a fonte oficial citada.

## Observações do M5 (20/12/2026)

- FBSP, infográfico "Retrato dos feminicídios no Brasil" (https://forumseguranca.org.br/wp-content/uploads/2026/03/infografico-dia-mulher-2026.pdf), lido por completo: confirma 1.568 feminicídios em 2025, alta de 14,5% sobre 2021, 50% em cidades até 100 mil (2024), taxas 1,7, 1,2 e 1,1, 5% e 3%, 81% e 40%, 98% e 73%. Os 41% das mulheres e os 27,1% vêm da cobertura da imprensa.
- CNJ: as páginas devolveram 403 ao acesso automatizado, mas abriram no navegador do app e foram lidas por completo. Confirmado (19/05/2026): tempo médio de cerca de 14 dias em 2020 para cerca de 3 dias em 2026, 53% das decisões no mesmo dia e cerca de 90% dos pedidos analisados em até dois dias. Confirmado (11/05/2026): "em 2025, foram apreciadas mais de 950 mil medidas protetivas". O "945 mil pedidos" não foi confirmado e foi retirado do site. O "cerca de 620 mil concedidas" aparece na mesma página sem o ano explícito e não foi usado.
