# Grimório Noturno

Um app gratuito que ajuda a entender cartas de *Magic: The Gathering* na hora, na mesa de jogo.

Você digita o nome da carta e o app mostra a imagem original, explica o custo de mana em palavras ("3 genéricos e 2 brancos") e lê tudo em voz alta. As palavras do jogo, como "Voar" e "Atropelar", têm explicações curtas no glossário.

Acesse no [link oficial do Grimório Noturno](https://grimorionoturno.lunasoftwares.com).

<p align="center">
  <img src="docs/preview-inicio-celular.webp" alt="Tela inicial do Grimório Noturno no celular" width="300">
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="docs/preview-carta-celular.webp" alt="Ficha da carta Liliana, Curandeira Herege no Grimório Noturno, no celular" width="300">
</p>

Faz parte da [Luna Softwares](https://www.lunasoftwares.com).

## Para quem é

- Para quem tem baixa visão: letra grande, contraste alto e leitura em voz alta.
- Para quem tem daltonismo: as cores de mana sempre aparecem também escritas, então não é preciso reconhecer a cor.
- Para quem tem dislexia: fonte feita para facilitar a leitura e espaçamento ajustável.
- Para quem está começando e ainda não conhece os termos do jogo.
- Para quem quer ver a tradução de uma carta.

## O que dá para fazer

- Buscar a carta pelo nome, com sugestões enquanto digita.
- Ver a imagem original da carta ao lado da versão em texto.
- Ouvir a carta em voz alta e escolher a velocidade.
- Ajustar o tamanho da letra, o espaçamento e o contraste.
- Usar o tema noturno ou o claro (sem tons muito claros, pensando em quem tem sensibilidade à luz).
- Desligar as animações. Se o celular ou o computador estiver com "reduzir movimento" ligado, elas já ficam desligadas.
- Usar o app todo pelo teclado.
- Trocar o idioma do app entre português e inglês.

## Privacidade

O app não pede cadastro e não usa anúncios nem cookies. Para contar quantas pessoas usam o app, ele usa o Vercel Web Analytics, que conta visitas sem cookies e sem identificar ninguém. Suas preferências e as últimas cartas abertas ficam guardadas só no seu aparelho.

A câmera lê a carta no próprio aparelho, e a imagem não é enviada a nenhum servidor. Ela só sai do aparelho se você usar **Reportar erro** e enviar o formulário de contato. A busca por voz usa o reconhecimento de fala do navegador; no Chrome, o áudio é processado pelo Google.



## Como foi feito

### Tecnologias

| O quê | Para que serve aqui |
| --- | --- |
| React | Monta as telas a partir de peças reutilizáveis, como o botão e a barra de abas, escritas em JSX |
| TypeScript | JavaScript com tipos, que avisa sobre erros antes de o app rodar |
| Vite | Roda o app no computador durante o desenvolvimento e gera a versão final, transformando o React (JSX) e o TypeScript em JavaScript que o navegador entende |
| HTML, CSS e JavaScript | O que o navegador recebe no fim: uma página HTML, o CSS e o JavaScript gerado pelo Vite |
| CSS com variáveis | Cores, espaçamentos e temas (noturno e claro) num lugar só, sem framework de CSS |
| Web Speech API | A leitura em voz alta e a busca falando o nome da carta, com os recursos que já vêm no aparelho |
| PWA (manifesto e service worker) | Permite abrir por link ou QR code e, se a pessoa quiser, instalar na tela inicial. O service worker é simples e não guarda nada |
| Fontsource | As fontes Atkinson Hyperlegible Next e Cormorant Garamond ficam dentro do app, sem depender do Google Fonts |
| Oxlint | Revisa o código e aponta erros comuns |
| Playwright e axe-core | Testes que abrem o app num navegador de verdade e conferem as regras de acessibilidade, até o nível AAA |
| MediaDevices e Canvas | Abrem a câmera e preparam os quadros para a leitura no próprio aparelho |
| Tesseract.js e WebAssembly | Leem o nome escrito na carta, no aparelho, em português ou inglês |
| Lista de nomes em português | Arquivo gerado a partir do Scryfall que liga cada nome em português ao nome em inglês. É usado nas sugestões da busca e na câmera |
| Node.js | Roda os scripts que geram, a partir do Scryfall, os arquivos de dados das cartas e a lista de nomes em português |
| Python, Opus-MT e CTranslate2 | Script que prepara, de uma vez, o texto adaptado das cartas que nunca saíram em português, com um modelo de tradução aberto e gratuito |
| GitHub Actions | Roda esse script todo mês e atualiza os textos adaptados das cartas novas |
| API do Scryfall | Consulta nomes, textos, imagens e o catálogo de nomes das cartas |
| Resend | Entrega por e-mail as mensagens do formulário de contato |
| Vercel | Hospeda o site e a função que envia o formulário |
| Vercel Web Analytics | Conta as visitas sem cookies e sem identificar ninguém |

### Como o app conversa com o Scryfall

O Scryfall é um site público com os dados de todas as cartas de Magic. O app pede as informações direto à API dele, sem chave de acesso e sem servidor próprio no meio:

- Enquanto a pessoa digita, o app junta duas fontes de sugestões: os nomes em inglês vêm do Scryfall (`/cards/autocomplete`), que só sugere em inglês, e os nomes em português vêm da lista que fica dentro do app. Os nomes no idioma do app aparecem primeiro, até oito no total.
- Quando ela escolhe, o app procura a carta no idioma escolhido no app (`/cards/search` com o nome entre aspas e `lang:pt` ou `lang:en`). Um nome em português digitado com o app em inglês é trocado pelo nome em inglês usando a mesma lista.
- Se o app está em português e a carta nunca saiu em português, usa um texto adaptado que vem dentro do app e avisa na ficha que é uma adaptação. Esse texto é preparado antes, de uma vez: reaproveita as frases das cartas que já saíram em português, traduz o resto com um modelo aberto e gratuito e corrige os termos de Magic com uma lista de ajustes. O nome da carta continua em inglês. Se nem isso existir, mostra a carta em inglês.
- Quando o nome vem da câmera ou da voz, aceita pequenos erros de digitação (`/cards/named?fuzzy=`) e, se preciso, procura pelas palavras lidas (`/cards/search` com `lang:` e os termos). Depois compara o que foi lido com os nomes encontrados e só aceita quando a semelhança é alta. Na busca por voz, se dois nomes ficarem parecidos, pede confirmação antes de abrir.
- O catálogo com todos os nomes de cartas (`/catalog/card-names`) é baixado uma vez, fica guardado por 14 dias no aparelho e é usado para comparar o que o leitor da câmera entendeu. Se o download falhar, o app usa a última lista guardada ou, se não houver, a lista que vem dentro dele. Os nomes em português vêm da lista própria do app.
- As últimas dez cartas abertas ficam guardadas no aparelho, então reabrir uma delas não precisa consultar o Scryfall de novo. A imagem da carta ainda vem da internet.

Para respeitar as regras do Scryfall, o app espera pelo menos 100 ms entre um pedido e outro, desiste de um pedido que passe de 3,5 s, tenta de novo uma vez e avisa quando está sem internet. As imagens aparecem na versão original, sem cortar nem mudar cores, com o nome do artista.

### Câmera: como o app reconhece a carta

Ao abrir a câmera, o app espera a imagem parar por 250 ms e confere se há contraste suficiente. Assim ele não lê um quadro tremido.

Depois, procura o retângulo da carta na imagem, endireita a foto e tenta ler o nome na faixa do topo. Se o nome não aparecer ali, tenta as outras faixas de texto e também a carta de lado ou de cabeça para baixo. Cada tentativa tem um limite de tempo, para o app continuar respondendo enquanto procura.

A leitura do nome usa o Tesseract.js, que roda dentro do aparelho. Ele é preparado só com os modelos de português e inglês, lê uma linha de cada vez e ignora os caracteres que não aparecem em nomes de cartas. Os modelos e o motor ficam dentro do próprio app, então não é preciso baixar nada de fora na primeira leitura.

O texto lido é comparado com o catálogo de nomes de cartas, tolerando letras trocadas, nomes cortados e pedaços do nome. Um nome só é aceito junto com o custo de mana: o app conta os símbolos no canto do nome e confere com a quantidade da carta. Quando a contagem fica duvidosa, só aceita nomes lidos quase sem erro. Se ainda houver nomes parecidos, desempata pela linha de tipo (criatura, feitiço, mágica instantânea, terreno...) e, em criaturas, pelo poder e pela resistência. Depois compara com a base de tipos e custos. A arte não entra na decisão, porque muda entre edições, cartas foil e artes personalizadas.

Quando a leitura não fecha, o app dá uma dica: aproximar a carta ou endireitar, com vibração, e continua tentando sozinho.

O reconhecimento acontece no aparelho, e o app envia ao Scryfall apenas o texto lido. A imagem fica no aparelho.

## O que estou aprendendo

- Ler imagem no navegador: pegar o quadro da câmera, achar o contorno da carta, corrigir a inclinação e deixar a imagem pronta para o leitor de texto.
- OCR na prática: escolher os parâmetros do Tesseract, limitar os caracteres aceitos e conviver com o que ele erra.
- Comparar texto com tolerância a erros: catálogo indexado por trigramas, distância de edição e limites de confiança em vez de igualdade exata.
- Desempatar com regras do jogo: usar a linha de tipo, o custo de mana e o poder/resistência, que toda carta traz impressos, em vez da arte.
- Orçamento de tempo: decidir quanto o app pode gastar por quadro e cortar caminho quando a resposta já está boa.
- Acessibilidade na prática: contraste AAA, navegação por teclado, leitor de tela, movimento reduzido, linguagem simples e testes automáticos com o axe.
- Testes que abrem o navegador de verdade: Playwright simulando câmera, microfone, rede e um Scryfall de mentira.
- Consumir uma API pública com cuidado: limite de pedidos, espera entre chamadas, erros, falta de internet e cache no aparelho.
- React com TypeScript: dividir as telas em componentes, dar tipos aos dados das cartas e manter o estado previsível.
- Design system: transformar um protótipo em tokens de cor, tipografia e componentes.
- PWA: fazer um site funcionar como app no celular, com manifesto, ícones e tema.


## Formulário de contato

Abra **Contato** ou use o link em Ajuda, Sobre ou no rodapé. Escolha o assunto, escreva a
mensagem e informe por onde quer receber a resposta. Você pode anexar várias
imagens, revisar a lista e remover anexos antes de enviar. Os atalhos
**Reportar erro** na câmera e na ficha selecionam o assunto automaticamente e
incluem uma captura quando houver. A captura só é transmitida ao enviar.


## Aviso

Este é um projeto independente sem qualquer vínculo, endosso ou afiliação com a Wizards of the Coast LLC ou Hasbro. *Magic: The Gathering*, seus respectivos logotipos, símbolos de mana e designs de cartas são propriedades registradas da Wizards of the Coast LLC. API do Scryfall.
