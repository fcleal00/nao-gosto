# Não gosto

Lista do que cada um da família não gosta: pessoas, comida, restaurantes, lugares e sentidos.

## Publicar no GitHub Pages

1. Crie um repositório e envie todos os arquivos desta pasta para a raiz dele.
2. Em **Settings > Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
3. O endereço aparece nessa mesma página: `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Instalar

- **iPhone:** abra o endereço no Safari, toque em **Compartilhar** e em **Adicionar à Tela de Início**. Abra pelo ícone antes de riscar: o app instalado e o Safari guardam listas separadas.
- **Android:** abra o endereço no Chrome, toque no menu de três pontos e em **Adicionar à tela inicial** ou **Instalar app**.

Quando você troca os arquivos no GitHub, os aparelhos recebem a versão nova na próxima abertura com internet.
A cada mudança, aumente o mesmo número em três lugares: `versao.json`, `VERSAO` em `index.html` e `CACHE` em `sw.js`. É ele que avisa os aparelhos.

## Sincronizar os aparelhos

1. Uma pessoa toca em **Começar uma lista nova**, escreve os nomes e abre **Ajustes > Criar o código da família** e segue os passos. Usa o Firebase Realtime Database, do Google, no plano gratuito Spark.
2. Depois toca em **Enviar código para a família**.
3. Os outros colam a mensagem na primeira tela do app, em **Código da família**.

Sem internet, o app continua funcionando e sincroniza quando ela voltar. Se duas pessoas mudarem o mesmo risco, vale a mudança mais recente.

## Onde ficam os dados

No aparelho de cada um e, com a sincronização ligada, no seu banco do Firebase, cifrados com o código da família.
Quem tem o código vê e muda tudo: não o publique nem o coloque no GitHub.
Riscos, notas e itens adicionados no app nunca vão para o GitHub. Os nomes da família também não: eles vêm com o código.

## Mudar os itens pré-carregados

Edite o bloco `DADOS`, no começo do script em `index.html`. Cada tipo começa com um emoji e um espaço, e os itens são separados por `|`.
Mudar o texto de um item já riscado cria um item novo, e o risco antigo não o acompanha.
O arquivo é público: não escreva nele o nome de quem vocês não gostam. Adicione-o dentro do app.
