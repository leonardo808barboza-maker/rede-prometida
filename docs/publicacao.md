# Publicação na HostGator (cPanel, Gerenciador de Arquivos)

O site é só a pasta `site/`: HTML, CSS, JS e JSON, sem servidor e sem banco. Todos os caminhos são relativos, então funciona na raiz do domínio ou em qualquer subpasta, por exemplo `public_html/rede-prometida/`.

## Passo a passo

1. **Gerar o pacote.** No PowerShell, dentro da pasta do projeto, depois do último commit (o pacote sai exatamente do commit, sem arquivos soltos):

   ```powershell
   & "C:\Program Files\Git\cmd\git.exe" archive --format=zip -o ..\rede-prometida-site.zip HEAD:site
   ```

   O arquivo `rede-prometida-site.zip` fica na pasta acima do projeto. Ele tem o conteúdo de `site/` na raiz do zip (`index.html`, `assets/`, `data/` e as outras páginas).
2. **Entrar no cPanel** da HostGator pelo painel da sua conta (você faz o login, ninguém mais precisa da senha) e abrir **Gerenciador de Arquivos**.
3. **Escolher o destino.** Abra `public_html`. Para publicar em subpasta, clique em **+ Pasta**, crie `rede-prometida` e entre nela. Para publicar na raiz do domínio, fique em `public_html` (cuidado: `index.html` novo substitui um que já exista).
4. **Enviar.** Clique em **Carregar** (Upload), escolha `rede-prometida-site.zip` e espere 100%.
5. **Extrair.** Volte ao Gerenciador, clique com o botão direito no `.zip`, **Extract**, confirme a pasta de destino e depois apague o `.zip`. Confira que `index.html` está direto na pasta (e não dentro de outra pasta `site`).
6. **Testar no endereço publicado**, em aba normal e no celular:
   - a página inicial abre e as 100 bolinhas acendem;
   - busque "Camocim" e abra a cidade (confere que os JSON carregam);
   - `cidade.html?c=2302602`, `oficio.html?c=2302602` e `caminho.html`;
   - "Baixar dados (CSV)" numa cidade e o link do CSV nacional em `metodologia.html`;
   - aba Network (F12): só arquivos do próprio domínio, nenhuma requisição a outro endereço.
7. **Anotar** a URL publicada e o hash do commit no README (seção "Publicação"). O site publicado deve ser exatamente o conteúdo de `site/` desse commit.

## Se algo der errado
- Página em branco ou "Não foi possível carregar os dados": os arquivos de `data/` não subiram ou ficaram na pasta errada. Confira se existe `data/index.json` ao lado do `index.html`.
- 404 ao abrir uma cidade: o `.zip` foi extraído em uma subpasta extra.
- Não envie `.env`, a pasta `data/raw` nem `referencia-hackathon/`: nada disso faz parte do site.

## Privacidade
A hospedagem pode registrar acessos técnicos (endereço de IP, horário e página). O site não grava cookies, não usa analytics e não faz requisições a terceiros.
