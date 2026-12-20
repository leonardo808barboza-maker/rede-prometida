# Rede Prometida

**Hackathon de Natal Papo de Dev RJ, 2026**  
**Tema:** Segurança Pública  
**Participante:** [preencher]  
**Área de atuação:** [preencher]  
**Formato da entrega:** site estático publicado na HostGator  
**Pitch:** descritivo completo com prints em `docs/perguntas-projeto.md` (a escrever)  
**Perfil para divulgação em caso de premiação:** [preencher]

> Estado atual: marco M0 concluído (teste de dados). Este README cresce a cada marco e será ajustado ao template oficial antes da entrega.

## Sobre o projeto

Toda mulher tem direito à proteção. O atendimento especializado ainda depende de onde ela mora.

A Rede Prometida mostra, para cada município brasileiro, o que a fonte oficial registra sobre a rede de proteção à mulher, compara cidades do mesmo porte e gera um pedido de informação pronto (Lei de Acesso à Informação) para perguntar ao órgão certo o que está sendo feito. Há duas portas: "Preciso de orientação" e "Quero perguntar ao poder público".

O site não coleta dados, não tem login e não faz requisições a serviços de terceiros. Não é serviço de emergência: em perigo, 190 e Ligue 180.

## Uso de IA

Este projeto foi planejado e desenvolvido com apoio do Claude (Anthropic). O site não usa IA: o pedido de informação é um modelo fixo, revisável.

## Parecidos e diferença (a completar)

Painel Ligue 180 (Ministério das Mulheres), Mapa do Acolhimento, Mapa das Delegacias da Mulher da AzMina, MOPS/MDS, Ela Protegida, painéis estaduais e Mapa Nacional da Violência de Gênero do Senado já mostram serviços ou dados de violência. Não conseguimos provar que nada igual exista. O que fazemos de diferente é medir a lacuna por porte de cidade e entregar o pedido pronto ao órgão certo, sem coletar dado de vítima.

Observação datada (20/12/2026): o Painel da Rede de Atendimento do Ligue 180 é um relatório Power BI embutido na página do Ministério das Mulheres, e a página não oferece download da lista de serviços. Por isso o projeto não usa os dados dele.

## Como executar e testar

Requisitos: Python 3.11 ou mais novo. O site (M2) ainda não existe; o M1 entrega o dataset.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m pipeline.build
.\.venv\Scripts\python.exe -m pytest
```

`pipeline.build` baixa as fontes para `data/raw` (fora do Git, ver `pipeline/download.py` e `docs/fontes.md`) e gera `site/data` (índice, um JSON por UF, resumo, vitrine e `csv/municipios.csv`). As colunas do CSV estão em `docs/metodologia.md`.

## Configuração e variáveis de ambiente

O projeto não usa segredos nem variáveis de ambiente. Ver `.env.example`.

## Organização do projeto

```text
README.md
docs/
  m0-achados.md        resultado do teste de dados (interno)
  fontes.md            inventário de fontes
  metodologia.md       regras de classificação e limites
data/raw/              dados brutos baixados das fontes
pipeline/  site/  tests/
```

## Limitações e próximos passos

Dados da MUNIC 2023 (respondida pelas prefeituras). Só delegacia física por município. Ver `docs/metodologia.md`.

## Site (M2)

Site estático em `site/` (HTML, CSS e JS puro, sem build, caminhos relativos). Para ver local, sirva a pasta `site` (o navegador não carrega os JSON por `file://`):

```powershell
.\.venv\Scripts\python.exe -m http.server 8765 --directory site
```

Páginas: `index.html`, `cidade.html?c=CODIGO_IBGE`, `caminho.html`, `quem-cobra.html`, `oficio.html?c=CODIGO_IBGE` e `metodologia.html`. O pedido é um modelo fixo montado no navegador, sem IA e sem envio de dados.


## Publicação

Passo a passo para subir `site/` pelo Gerenciador de Arquivos do cPanel: `docs/publicacao.md`. O site usa só caminhos relativos e foi testado em subpasta aninhada.

Teste de privacidade (20/12/2026, aba Network e Resource Timing, site servido em subpasta `/a/b/rede/`): 11 páginas e estados (início com busca, cidades com delegacia, sem delegacia e com traço, caminho com e sem cidade, quem cobra, pedido com e sem cidade, metodologia e cidade inexistente), 0 requisições fora do próprio site, 0 cookies, 0 itens em localStorage e sessionStorage, 0 erros no console. A única saída para outro endereço é o botão "Sair rápido", que só navega quando o botão é clicado (ou Esc três vezes).

Commit publicado (o conteúdo de `site/` neste commit é o que vai para a hospedagem): `e2df995`. Os commits seguintes só mudam documentação fora de `site/`; confira com `git diff e2df995 HEAD --stat -- site`.
URL publicada: a preencher depois do envio pelo cPanel