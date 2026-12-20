# CLAUDE.md: Rede Prometida (Hackathon de Natal Papo de Dev RJ 2026)

## O que é este projeto
Rede Prometida é um site estático e público, com duas portas ("Preciso de orientação", o caminho de atendimento, e "Quero perguntar ao poder público", para vereadoras, jornalistas, ONGs e conselhos), que mostra, para cada município brasileiro, o que a lei promete em proteção às mulheres e o que existe de fato, e gera um pedido de informação pronto (Lei de Acesso à Informação) para cobrar o órgão certo. Tema do hackathon: Segurança Pública. Participação individual. Idioma de tudo (site, docs, commits, comentários): português do Brasil.

Frase-tese: "Toda mulher tem direito à proteção. O atendimento especializado ainda depende de onde ela mora." Objetivo: fazer o dado público sobre o suporte à mulher virar pergunta ao órgão certo, principalmente nas cidades pequenas.

Leia PLANO-PROJETO.md antes de qualquer código. Ele manda no escopo, nos dados e no cronograma. A referência visual e de texto do site é docs/prototipo.html (seção 5A do plano); ele já está na pasta.

## Links oficiais (conferir sempre que houver dúvida de regra)
- Site do evento (Papo de Dev RJ): https://papodedevrj.com/
- Repositório oficial do hackathon (regras, avaliação, submissão e templates): https://github.com/thaissacarvalho/hackaton-natal-papo-de-dev. Clonar em referencia-hackathon/ (já está no .gitignore).
- E-mail de submissão: papodedevrj@gmail.com. Prazo: segunda 21/12/2026, 18h de Brasília.
- Em caso de conflito entre este arquivo e as regras oficiais, valem as oficiais: parar e me avisar.

## Regras que NUNCA podem ser violadas (desclassificação)
- Prazo: segunda 21/12/2026, 18h de Brasília (não 23:59). Meta interna: enviar até as 13h de segunda.
- Nenhum dado pessoal real, mesmo que público: nada de nome de vítima, agressor ou caso, nem endereço ou telefone de pessoa. Só dados agregados por município e contatos institucionais de fonte oficial.
- Nunca versionar credenciais. Manter `.env.example` (pode ser só um comentário dizendo que o projeto não usa segredos).
- Declarar no README que o Claude foi usado no desenvolvimento.
- Nenhuma requisição a terceiros: sem fontes externas, CDN, mapa com tiles, analytics ou scripts de outros domínios. Antes de publicar, conferir na aba Network e registrar no README.
- Tudo deve nascer neste repositório, a partir de 16/12 ou depois. Não reaproveitar projeto anterior.
- O app precisa estar publicado na HostGator (hospedagem compartilhada). Portanto: somente site estático. Nada de servidor Node, Streamlit, Docker ou banco em produção.
- O e-mail de submissão é enviado uma única vez para papodedevrj@gmail.com, e o primeiro envio é o que vale. O assunto deve ser copiado de referencia-hackathon/templates/email-submissao.md, não digitado (é a única exceção à regra dos travessões, porque o assunto oficial os contém).
- Depois que o e-mail de submissão for enviado, congelar tudo. Alterar o commit entregue desclassifica. Repositório e materiais acessíveis de 21 a 25/12.
- Entrega exige: README (template oficial), docs/perguntas-projeto.md (4 perguntas), pitch (vídeo até 1:30 ou texto completo com prints em docs/imagens/), link do commit entregue, link do site publicado, bibliografia (título, autor ou instituição, link, data de acesso, informação usada, ligada às afirmações), instruções de rodar e testar.
- Antes do commit de entrega: remover do repositório a seção 17 do PLANO-PROJETO.md e as "Notas internas" do pitch (o repositório é público e fica congelado). O site publicado deve ser exatamente o conteúdo de site/ do commit entregue, com o hash anotado no README.
- Antes de começar, ler os arquivos oficiais em referencia-hackathon/ (clone do repositório oficial, listado no .gitignore): docs/regras.md, docs/avaliacao.md, docs/submissao.md e templates/.

## Pesos da avaliação
Criatividade 30, impacto social 25, escalabilidade 20, técnica 15, documentação 10. Tecnologia e complexidade não dão bônus. Priorize clareza, originalidade e impacto, não sofisticação.

## Princípios do produto
1. Todo número mostra fonte e ano. Sem dado, escrever "sem informação". Nunca estimar sem avisar.
2. Não afirmar causalidade. Proibido escrever que delegacia "reduz homicídios" ou "salva vidas". A evidência é disputada. A tese é desigualdade territorial de acesso à rede e distância entre a lei e a realidade.
3. Segurança de quem usa: sem login, sem analytics, sem cookies de rastreio, sem guardar buscas. Botão "Sair rápido" sempre visível, mas nunca apresentado como garantia: ele não apaga o histórico do navegador, e a hospedagem pode registrar acessos técnicos. Nunca prometer anonimato total. 190 e Ligue 180 sempre visíveis. Aviso: "dados podem estar desatualizados, ligue antes de ir".
4. Nunca coletar relato de vítima, nunca prometer proteção, nenhum formulário que envie dados a algum servidor.
5. Nunca rotular cidade como "segura" ou "perigosa". Poucos registros numa cidade sem rede é possível invisibilidade, dito como pergunta.
6. Taxas em cidades pequenas são instáveis. Agrupar por faixa de porte. Não fazer ranking de cidades minúsculas por taxa.
7. Concorrentes e vizinhos que precisam ser citados e diferenciados no README: Painel Ligue 180 (rede de serviços), Mapa das Delegacias da Mulher da AzMina, MOPS/MDS (serviços por município), Ela Protegida (plataforma de relato e triagem usada por prefeituras e ONGs), painéis estaduais como o do RS, Mapa Nacional da Violência de Gênero (Senado). Diferencial nosso: diagnóstico de lacunas por município, comparação por porte, e ofício de cobrança com o destinatário correto, sem nenhum dado de vítima.
8. As alternativas à delegacia nova aparecem também para o visitante (home, cidade sem delegacia e topo do pedido), não só dentro do texto do pedido. Cada afirmação precisa de fonte oficial. O pedido de informação (e qualquer ofício) nunca pede só "criem uma delegacia da mulher". Pergunta também por alternativas viáveis no curto prazo: atendimento por agente feminina e sala reservada na delegacia comum, sala especializada com videoconferência, capacitação da equipe. O pedido tem três blocos: contexto, perguntas e solicitações (pedido de avaliação, tom de pergunta, nunca acusação). Ao falar de "Sala Lilás", descrever pelo que é, pois o termo tem sentidos diferentes (IML, SUS, delegacia).
9. Status da rede no site: "Tem (segundo a fonte)", "Não há segundo a fonte" ou "Sem informação", sempre com fonte, ano e abrangência quando houver. Nunca escrever "Não tem" como fato. Nunca afirmar que cidade sem delegacia da mulher descumpre a lei: a Lei 14.541/2023 exige 24h das que existem e prioridade de agente feminina onde não há. Frase-tese: "Toda mulher tem direito à proteção. O atendimento especializado ainda depende de onde ela mora." (qualquer delegacia registra ocorrência, o que varia é o suporte especializado) Sem ranking de cidades, só diagnóstico de cobertura. O site é transparência e orientação, não serviço de emergência: para emergência, 190 e 180.
10. Delegacia da mulher mais próxima: o município mais próximo que consta com delegacia da mulher na fonte, com a distância em linha reta entre as sedes, calculada no pipeline. Sempre como fato de cobrança, com o aviso "não é o trajeto, ligue antes". Nunca como rota. Entra no MVP se o M0 for GO. Também entra no pedido.
11. Duas portas. O Caminho (orientação) usa só texto de fonte oficial revisado, começa sempre por 190 e 180, nunca traz endereço, telefone, horário ou rota de uma delegacia específica sem fonte oficial datada, não dá aconselhamento jurídico e manda "ligar antes". Se um passo não tiver fonte oficial, sai do texto. No protótipo, itens sem fonte aparecem com a etiqueta amarela "confirmar". A porta Para quem cobra é o diferencial do projeto e o centro do pitch. O botão do pedido se chama "Pergunte ao órgão" (não "Cobre": soa a acusação).
12. Impacto: o site não coleta dados, então o impacto é descrito como cadeia (informação, pedido, resposta pública) e o README tem a seção "Impacto e como medir". Observação sobre o Painel Ligue 180 só como fato datado, sem crítica. Não raspar painéis: só usar dado com exportação oficial.
13. Dado pronto para uso: CSV nacional com colunas documentadas em docs/metodologia.md, CSV da cidade, ficha para imprimir. Cada município tem selo de cobertura (quantos serviços têm informação na fonte).
14. Cidades vitrine: 5 a 10 municípios de portes diferentes, conferidos à mão contra a fonte. A qualidade só é afirmada para elas. Demonstração, prints e pitch usam cidades vitrine.
15. Instrumentos: o site gera pedido de acesso à informação (LAI). Ofício, requerimento de vereador e ouvidoria são outros instrumentos, e o topo do pedido diz isso. A regra de direcionamento por competência (Estado, prefeitura, Tribunal) fica documentada em docs/metodologia.md, com aviso "confira o destinatário antes de enviar".
16. Escopo em camadas e linha de corte (plano, seções 5 e 9). Não acrescentar funcionalidade nova. Se atrasar, seguir a ordem de corte do plano. Pitch em texto com prints em docs/imagens/; vídeo só se sobrar tempo.
17. Diferencial: nunca escrever "ninguém faz" nem "inédito". Abrir demonstração e README pela ação (pedido pronto), não pelos dados, e citar os concorrentes.

## Arquitetura
- pipeline/: Python 3.11+ com pandas. Lê data/raw e escreve site/data/*.json. Comando único: `python -m pipeline.build`.
- site/: HTML, CSS e JS puro, sem etapa de build. Mobile first, acessível (contraste, teclado, labels, foco). Fontes do sistema, ícones em SVG inline. Caminhos relativos, sem barra inicial, para o site funcionar também em subpasta da HostGator. Páginas: index.html, cidade.html?c=CODIGO_IBGE, caminho.html?c=CODIGO_IBGE, quem-cobra.html, oficio.html?c=CODIGO_IBGE, metodologia.html. CSV nacional em site/data/csv/municipios.csv (gerado pelo pipeline); CSV da cidade gerado no navegador (Blob), sem enviar nada. Sem mapa de tiles (Leaflet, OpenStreetMap, Google). Se sobrar tempo, mapa SVG próprio por UF.
- Um JSON leve de índice para a busca e um JSON por UF (site/data/uf/XX.json) carregado sob demanda.
- tests/: pytest. Conferir 5.570 municípios, códigos IBGE únicos, ausência de nulos críticos, cálculo de distância e regras de classificação.
- docs/: metodologia.md, fontes.md, perguntas-projeto.md, imagens/.

## Como trabalhar
- Trabalhe por marcos: M0 teste de dados, M1 dataset, M2 site, M3 ofício, M4 publicação, M5 documentação. O desenvolvimento começa no domingo 20/12 à tarde. Linha de corte às 23:45 de domingo (plano, seção 9). Commits pequenos, mensagens em português.
- Toda fonte usada entra em docs/fontes.md na hora (título, instituição, URL, data de acesso, o que foi usado).
- Nunca inventar número de tabela, URL ou valor. Se não achar, pare e me pergunte.
- Se um dado não for baixável, use a alternativa do plano e registre a limitação visível no site.
- Ao fim de cada marco: rodar testes, abrir o site local e conferir visualmente.
- Documentação cresce junto com o código. Não deixar README e bibliografia para o fim.
- Nos textos em português, não usar travessão nem meia-risca.
- O pedido usa tom respeitoso e objetivo, com perguntas em vez de acusações. É um modelo fixo, sem IA no momento do uso. Prazo verificado: art. 11 da Lei 12.527/2011 (20 dias, prorrogáveis por mais 10) e recurso em 10 dias (art. 15). Não inventar URL de canal de protocolo.
- Design: seguir docs/prototipo.html. A abertura com as 100 cidades acendendo é obrigatória. Estados obrigatórios: cidade não encontrada, fonte sem dado, falha ao carregar, sem JavaScript, impressão. Respeitar "reduzir movimento".
- Não colocar: geolocalização, chat ou IA no site, login, ranking, mapa de calor por cidade, PWA ou ícone na tela inicial, analytics, rota ou "vá até lá".
