import type { Idioma } from '../types/card'

export type Categoria = 'tipos' | 'regras' | 'palavras'

export interface Termo {
  id: string
  categoria: Categoria
  original: string
  nome: Record<Idioma, string>
  adaptacao?: string
  definicao: Record<Idioma, string>
  variacoes?: Variacao[]
  tags: string[]
}

export interface Variacao {
  original: string
  nome: Record<Idioma, string>
  detalhe?: Record<Idioma, string>
}

export const GLOSSARIO: Termo[] = [
  {
    id: 'reach',
    categoria: 'palavras',
    original: 'Reach',
    nome: { pt: 'Alcance', en: 'Reach' },
    definicao: { pt: 'Pode bloquear criaturas que voam.', en: 'Can block creatures with flying.' },
    tags: ['voar', 'flying', 'bloquear', 'block', 'aranha', 'spider'],
  },
  {
    id: 'trample',
    categoria: 'palavras',
    original: 'Trample',
    nome: { pt: 'Atropelar', en: 'Trample' },
    definicao: {
      pt: 'Se o dano passar do necessário para destruir quem bloqueou, o resto vai para o jogador.',
      en: 'Damage beyond what is needed to destroy the blockers goes to the player.',
    },
    tags: ['dano', 'damage', 'bloquear', 'block', 'excesso', 'excess'],
  },
  {
    id: 'defender',
    categoria: 'palavras',
    original: 'Defender',
    nome: { pt: 'Defensor', en: 'Defender' },
    definicao: { pt: 'Não pode atacar.', en: 'Can’t attack.' },
    tags: ['atacar', 'attack', 'muralha', 'wall', 'bloquear', 'block'],
  },
  {
    id: 'haste',
    categoria: 'palavras',
    original: 'Haste',
    nome: { pt: 'Ímpeto', en: 'Haste' },
    definicao: {
      pt: 'Pode atacar no mesmo turno em que entrou no jogo.',
      en: 'Can attack the turn it comes into play.',
    },
    tags: ['atacar', 'attack', 'enjoo de invocação', 'summoning sickness', 'virar', 'tap'],
  },
  {
    id: 'first-strike',
    categoria: 'palavras',
    original: 'First strike',
    nome: { pt: 'Iniciativa', en: 'First strike' },
    definicao: {
      pt: 'Causa dano em combate antes das criaturas sem iniciativa.',
      en: 'Deals combat damage before creatures without first strike.',
    },
    tags: ['golpe duplo', 'double strike', 'dano', 'damage', 'combate', 'combat'],
  },
  {
    id: 'deathtouch',
    categoria: 'palavras',
    original: 'Deathtouch',
    nome: { pt: 'Toque mortífero', en: 'Deathtouch' },
    definicao: {
      pt: 'Qualquer dano que ela causa a uma criatura já destrói essa criatura.',
      en: 'Any damage it deals to a creature destroys that creature.',
    },
    tags: ['destruir', 'destroy', 'dano', 'damage', 'morte', 'death'],
  },
  {
    id: 'vigilance',
    categoria: 'palavras',
    original: 'Vigilance',
    nome: { pt: 'Vigilância', en: 'Vigilance' },
    definicao: {
      pt: 'Atacar não faz esta criatura virar. Ela continua pronta para bloquear.',
      en: 'Attacking doesn’t cause it to tap. It stays ready to block.',
    },
    tags: ['virar', 'tap', 'atacar', 'attack', 'bloquear', 'block'],
  },
  {
    id: 'lifelink',
    categoria: 'palavras',
    original: 'Lifelink',
    nome: { pt: 'Vínculo com a vida', en: 'Lifelink' },
    definicao: {
      pt: 'O dano que ela causa também dá a você a mesma quantidade de vida.',
      en: 'Damage it deals also makes you gain that much life.',
    },
    tags: ['vida', 'life', 'dano', 'damage', 'ganhar vida', 'gain life'],
  },
  {
    id: 'flying',
    categoria: 'palavras',
    original: 'Flying',
    nome: { pt: 'Voar', en: 'Flying' },
    definicao: {
      pt: 'Só pode ser bloqueada por criaturas que também voam ou que têm alcance.',
      en: 'Can only be blocked by creatures with flying or reach.',
    },
    tags: ['alcance', 'reach', 'bloquear', 'block', 'voo', 'asas'],
  },
  {
    id: 'connive',
    categoria: 'palavras',
    original: 'Connive',
    nome: { pt: 'Acobertar', en: 'Connive' },
    definicao: {
      pt: 'Compre um card e depois descarte um card. Se houver um número após acobertar, compre e descarte essa quantidade. Para cada card descartado que não seja terreno, coloque um marcador +1/+1 na permanente que acobertou.',
      en: 'Draw a card, then discard a card. If connive specifies a number, draw and discard that many instead. For every nonland card discarded this way, add a +1/+1 counter to the permanent that connived.',
    },
    tags: ['comprar', 'draw', 'descartar', 'discard', 'marcador', 'counter'],
  },
  {
    id: 'extort',
    categoria: 'palavras',
    original: 'Extort',
    nome: { pt: 'Extorquir', en: 'Extort' },
    definicao: {
      pt: 'Quando você conjura uma mágica, pode pagar um mana branco ou preto. Se pagar, cada oponente perde 1 ponto de vida e você ganha o total perdido dessa forma.',
      en: 'Whenever you cast a spell, you may spend one white or black mana. If you do, each opponent loses 1 life and you gain the total life they lost this way.',
    },
    tags: ['vida', 'life', 'drenar', 'drain', 'mana'],
  },
  {
    id: 'landwalk',
    categoria: 'palavras',
    original: 'Landwalk',
    nome: { pt: 'Travessia de terreno', en: 'Landwalk' },
    definicao: {
      pt: 'Esta criatura não pode ser bloqueada se o jogador defensor controlar um terreno do tipo indicado no nome da habilidade, mesmo que ele não seja básico.',
      en: 'This creature can’t be blocked as long as the defending player controls a land of the type named in the ability, even a nonbasic one.',
    },
    variacoes: [
      { original: 'Swampwalk', nome: { pt: 'Travessia de pântano', en: 'Swampwalk' } },
      { original: 'Islandwalk', nome: { pt: 'Travessia de ilha', en: 'Islandwalk' } },
      { original: 'Forestwalk', nome: { pt: 'Travessia de floresta', en: 'Forestwalk' } },
      { original: 'Mountainwalk', nome: { pt: 'Travessia de montanha', en: 'Mountainwalk' } },
      { original: 'Plainswalk', nome: { pt: 'Travessia de planície', en: 'Plainswalk' } },
      { original: 'Desertwalk', nome: { pt: 'Travessia de deserto', en: 'Desertwalk' } },
      { original: 'Legendary landwalk', nome: { pt: 'Travessia de terreno lendário', en: 'Legendary landwalk' } },
      { original: 'Nonbasic landwalk', nome: { pt: 'Travessia de terreno não básico', en: 'Nonbasic landwalk' } },
    ],
    tags: ['pântano', 'swamp', 'ilha', 'island', 'floresta', 'forest', 'montanha', 'mountain', 'planície', 'plains', 'deserto', 'desert', 'lendário', 'legendary', 'bloquear', 'block', 'walk'],
  },
  {
    id: 'landcycling',
    categoria: 'palavras',
    original: 'Landcycling',
    nome: { pt: 'Reciclar terreno', en: 'Landcycling' },
    definicao: {
      pt: 'Pague o custo e descarte este card da mão: procure no seu grimório um card do tipo indicado, revele-o, coloque-o na mão e embaralhe.',
      en: 'Pay the cost and discard this card from your hand: search your library for a card of the named type, reveal it, put it into your hand, then shuffle.',
    },
    variacoes: [
      { original: 'Swampcycling', nome: { pt: 'Reciclar Pântano', en: 'Swampcycling' } },
      { original: 'Islandcycling', nome: { pt: 'Reciclar Ilha', en: 'Islandcycling' } },
      { original: 'Forestcycling', nome: { pt: 'Reciclar Floresta', en: 'Forestcycling' } },
      { original: 'Mountaincycling', nome: { pt: 'Reciclar Montanha', en: 'Mountaincycling' } },
      { original: 'Plainscycling', nome: { pt: 'Reciclar Planície', en: 'Plainscycling' } },
      { original: 'Basic landcycling', nome: { pt: 'Reciclar terreno básico', en: 'Basic landcycling' } },
    ],
    tags: ['pântano', 'swamp', 'ilha', 'island', 'floresta', 'forest', 'montanha', 'mountain', 'planície', 'plains', 'reciclar', 'cycling', 'descartar', 'discard'],
  },
  {
    id: 'mill',
    categoria: 'palavras',
    original: 'Mill',
    nome: { pt: 'Triturar', en: 'Mill' },
    definicao: {
      pt: 'Coloque a quantidade indicada de cards do topo do seu grimório no seu cemitério. Se houver menos cards do que o efeito pediu, coloque todos os que restarem.',
      en: 'Move the indicated number of cards from the top of your library to your graveyard. If an effect asks for more than you have, move all the cards left.',
    },
    tags: ['cemitério', 'graveyard', 'grimório', 'library', 'topo', 'top'],
  },
  {
    id: 'surveil',
    categoria: 'palavras',
    original: 'Surveil',
    nome: { pt: 'Vigiar', en: 'Surveil' },
    definicao: {
      pt: 'Olhe a quantidade indicada de cards do topo do seu grimório. Ponha quantos quiser no cemitério e devolva os demais ao topo na ordem que preferir.',
      en: 'Look at the indicated number of cards from the top of your library. Send any of them to your graveyard and arrange the rest back on top.',
    },
    tags: ['cemitério', 'graveyard', 'grimório', 'library', 'topo', 'top', 'vidência', 'scry'],
  },
  {
    id: 'scry',
    categoria: 'palavras',
    original: 'Scry',
    nome: { pt: 'Vidência', en: 'Scry' },
    definicao: {
      pt: 'Olhe a quantidade indicada de cards do topo do seu grimório. Divida-os como quiser entre o topo e o fundo, escolhendo a ordem de cada grupo.',
      en: 'Look at the indicated number of cards from the top of your library. Split them between the top and bottom however you like, choosing the order of each group.',
    },
    tags: ['grimório', 'library', 'topo', 'top', 'fundo', 'bottom', 'vigiar', 'surveil'],
  },
  {
    id: 'ward',
    categoria: 'palavras',
    original: 'Ward',
    nome: { pt: 'Salvaguarda', en: 'Ward' },
    definicao: {
      pt: 'Quando um oponente escolhe esta permanente como alvo de uma mágica ou habilidade, anule essa mágica ou habilidade, a menos que ele pague o custo de salvaguarda.',
      en: 'When an opponent targets this permanent with a spell or ability, counter that spell or ability unless they pay the ward cost.',
    },
    tags: ['alvo', 'target', 'anular', 'counter', 'proteção', 'protection'],
  },
  {
    id: 'explore',
    categoria: 'palavras',
    original: 'Explore',
    nome: { pt: 'Explorar', en: 'Explore' },
    definicao: {
      pt: 'Revele o card do topo do seu grimório. Se for terreno, coloque-o na mão. Caso contrário, coloque um marcador +1/+1 na permanente que explorou e escolha deixar o card no topo ou colocá-lo no cemitério.',
      en: 'Reveal the top card of your library. If it is a land, put it in your hand. Otherwise, add a +1/+1 counter to the permanent that explored and choose whether to keep the card on top or move it to your graveyard.',
    },
    tags: ['terreno', 'land', 'marcador', 'counter', '+1/+1', 'grimório', 'library'],
  },
  {
    id: 'proliferate',
    categoria: 'palavras',
    original: 'Proliferate',
    nome: { pt: 'Proliferar', en: 'Proliferate' },
    definicao: {
      pt: 'Escolha quantas permanentes e jogadores quiser entre os que já têm marcadores. Dê a cada escolhido mais um marcador de cada tipo que ele já tem.',
      en: 'Choose any number of permanents and players that already have counters. Give each one another counter of every kind already there.',
    },
    tags: ['marcador', 'counter', 'veneno', 'poison', 'lealdade', 'loyalty'],
  },
  {
    id: 'flashback',
    categoria: 'palavras',
    original: 'Flashback',
    nome: { pt: 'Recapitular', en: 'Flashback' },
    definicao: {
      pt: 'Você pode conjurar a mágica do seu cemitério pagando o custo de recapitular. Se fizer isso, exile o card quando a mágica sair da pilha.',
      en: 'You may cast the spell from your graveyard for its flashback cost. If you do, exile the card when the spell leaves the stack.',
    },
    tags: ['cemitério', 'graveyard', 'exilar', 'exile', 'conjurar de novo'],
  },
  {
    id: 'cascade',
    categoria: 'palavras',
    original: 'Cascade',
    nome: { pt: 'Cascata', en: 'Cascade' },
    definicao: {
      pt: 'Ao conjurar a mágica, exile cards do topo do grimório até encontrar um card que não seja terreno e tenha valor de mana menor. Você pode conjurá-lo sem pagar seu custo de mana se a mágica resultante também tiver valor de mana menor. Ponha os cards que continuarem exilados no fundo em ordem aleatória.',
      en: 'When you cast the spell, exile cards from the top of your library until you reach a nonland card with a lower mana value. You may cast it for free if the resulting spell also has a lower mana value. Put the cards still exiled on the bottom in random order.',
    },
    tags: ['grimório', 'library', 'exilar', 'exile', 'grátis', 'free', 'valor de mana', 'mana value'],
  },
  {
    id: 'kicker',
    categoria: 'palavras',
    original: 'Kicker',
    nome: { pt: 'Reforçar', en: 'Kicker' },
    definicao: {
      pt: 'Ao conjurar a mágica, você pode pagar o custo extra de reforçar. O texto da carta diz o que acontece quando você paga esse custo.',
      en: 'As you cast the spell, you may pay its extra kicker cost. The card tells you what happens if you pay it.',
    },
    tags: ['custo extra', 'extra cost', 'pagar', 'pay', 'multikicker'],
  },
  {
    id: 'blitz',
    categoria: 'palavras',
    original: 'Blitz',
    nome: { pt: 'Blitz', en: 'Blitz' },
    definicao: {
      pt: 'Se conjurar a carta pelo custo de blitz, a criatura ganha ímpeto e faz você comprar um card quando ela morre. Sacrifique-a no início da próxima etapa final.',
      en: 'If you cast the card for its blitz cost, the creature gains haste and lets you draw a card when it dies. Sacrifice it at the beginning of the next end step.',
    },
    tags: ['ímpeto', 'haste', 'sacrificar', 'sacrifice', 'comprar', 'draw'],
  },
  {
    id: 'casualty',
    categoria: 'palavras',
    original: 'Casualty',
    nome: { pt: 'Baixa', en: 'Casualty' },
    definicao: {
      pt: 'Ao conjurar a mágica, você pode sacrificar uma criatura com poder pelo menos igual ao número indicado. Se fizer isso, copie a mágica e, se quiser, escolha novos alvos para a cópia.',
      en: 'As you cast the spell, you may sacrifice a creature whose power is at least the indicated number. If you do, copy the spell and choose new targets for the copy if you like.',
    },
    tags: ['sacrificar', 'sacrifice', 'copiar', 'copy', 'cópia'],
  },
  {
    id: 'ninjutsu',
    categoria: 'palavras',
    original: 'Ninjutsu',
    nome: { pt: 'Ninjutsu', en: 'Ninjutsu' },
    definicao: {
      pt: 'Pague o custo de ninjutsu e devolva para a mão um atacante seu que não foi bloqueado: coloque este card da sua mão no campo de batalha, virado e atacando.',
      en: 'Pay the ninjutsu cost and return an unblocked attacker you control to your hand: put this card from your hand onto the battlefield tapped and attacking.',
    },
    variacoes: [
      { original: 'Commander ninjutsu', nome: { pt: 'Ninjutsu de comandante', en: 'Commander ninjutsu' },
        detalhe: { pt: 'Também pode ser colocado no campo de batalha a partir da zona de comando.', en: 'It can also come from the command zone.' },
      },
    ],
    tags: ['ninja', 'atacar', 'attack', 'bloqueado', 'unblocked', 'mão', 'hand'],
  },
  {
    id: 'morph',
    categoria: 'palavras',
    original: 'Morph',
    nome: { pt: 'Metamorfose', en: 'Morph' },
    definicao: {
      pt: 'Você pode conjurar este card com a face voltada para baixo, como uma criatura 2/2 sem nome, por {3}. Depois, a qualquer momento, pague o custo de metamorfose para voltar a face para cima.',
      en: 'You may cast this card face down as a nameless 2/2 creature for {3}. Later, at any time, pay its morph cost to turn it face up.',
    },
    variacoes: [
      { original: 'Megamorph', nome: { pt: 'Megamorfose', en: 'Megamorph' },
        detalhe: { pt: 'Ao voltar a face para cima, recebe um marcador +1/+1.', en: 'When turned face up, it gets a +1/+1 counter.' },
      },
      { original: 'Disguise', nome: { pt: 'Disfarce', en: 'Disguise' },
        detalhe: { pt: 'A criatura 2/2 com a face voltada para baixo tem salvaguarda {2}.', en: 'The face-down 2/2 creature has ward {2}.' },
      },
    ],
    tags: ['face para baixo', 'face down', 'virar para cima', 'turn face up', '2/2', 'escondido', 'hidden'],
  },
  {
    id: 'escape',
    categoria: 'palavras',
    original: 'Escape',
    nome: { pt: 'Escapatória', en: 'Escape' },
    definicao: {
      pt: 'Você pode conjurar este card do seu cemitério pagando o custo de escapatória, que inclui exilar outros cards do seu cemitério.',
      en: 'You may cast this card from your graveyard by paying its escape cost, which includes exiling other cards from your graveyard.',
    },
    tags: ['cemitério', 'graveyard', 'exilar', 'exile', 'voltar', 'return'],
  },
  {
    id: 'warp',
    categoria: 'palavras',
    original: 'Warp',
    nome: { pt: 'Warp', en: 'Warp' },
    adaptacao: 'Dobra espacial',
    definicao: {
      pt: 'Você pode conjurar este card da mão pelo custo de warp. Ele é exilado no início da próxima etapa final, e você pode conjurá-lo do exílio em um turno seguinte.',
      en: 'You may cast this card from your hand for its warp cost. Exile it at the beginning of the next end step, then you may cast it from exile on a later turn.',
    },
    tags: ['dobra', 'dobra espacial', 'nave', 'spacecraft', 'exílio', 'exile', 'barato', 'cheap'],
  },
  {
    id: 'raid',
    categoria: 'palavras',
    original: 'Raid',
    nome: { pt: 'Raide', en: 'Raid' },
    definicao: {
      pt: 'Dá um efeito extra se você atacou com uma criatura neste turno.',
      en: 'Gives an extra effect if you attacked with a creature this turn.',
    },
    tags: ['atacar', 'attack', 'bônus', 'bonus'],
  },
  {
    id: 'dredge',
    categoria: 'palavras',
    original: 'Dredge',
    nome: { pt: 'Escavação', en: 'Dredge' },
    definicao: {
      pt: 'Se você for comprar um card, pode, em vez disso, colocar no cemitério a quantidade indicada de cards do topo do grimório e devolver este card do cemitério para a mão.',
      en: 'If you would draw a card, you may instead put the indicated number of cards from the top of your library into your graveyard and return this card from your graveyard to your hand.',
    },
    tags: ['cemitério', 'graveyard', 'comprar', 'draw', 'grimório', 'library', 'triturar', 'mill'],
  },
  {
    id: 'split-second',
    categoria: 'palavras',
    original: 'Split second',
    nome: { pt: 'Fração de segundo', en: 'Split second' },
    definicao: {
      pt: 'Enquanto esta mágica estiver na pilha, ninguém pode conjurar mágicas nem ativar habilidades que não sejam de mana.',
      en: 'As long as this spell is on the stack, players can’t cast spells or activate abilities that aren’t mana abilities.',
    },
    tags: ['pilha', 'stack', 'responder', 'respond', 'anular', 'counter'],
  },
  {
    id: 'convoke',
    categoria: 'palavras',
    original: 'Convoke',
    nome: { pt: 'Convocar', en: 'Convoke' },
    definicao: {
      pt: 'Suas criaturas podem ajudar a pagar esta mágica. Cada criatura que você vira ao conjurá-la paga {1} ou um mana da cor dela.',
      en: 'Your creatures can help cast this spell. Each creature you tap while casting it pays for {1} or one mana of that creature’s color.',
    },
    tags: ['virar', 'tap', 'criaturas', 'creatures', 'pagar', 'pay', 'mana'],
  },
  {
    id: 'amass',
    categoria: 'palavras',
    original: 'Amass',
    nome: { pt: 'Arregimentar', en: 'Amass' },
    definicao: {
      pt: 'Coloque a quantidade indicada de marcadores +1/+1 em um Exército que você controla. Se não tiver um, crie antes uma ficha de criatura Exército 0/0.',
      en: 'Put the indicated number of +1/+1 counters on an Army you control. If you don’t control one, first create a 0/0 Army creature token.',
    },
    tags: ['exército', 'army', 'ficha', 'token', 'marcador', 'counter', 'zumbi', 'orc'],
  },
  {
    id: 'menace',
    categoria: 'palavras',
    original: 'Menace',
    nome: { pt: 'Ameaçar', en: 'Menace' },
    definicao: {
      pt: 'Esta criatura só pode ser bloqueada por duas ou mais criaturas.',
      en: 'This creature can’t be blocked except by two or more creatures.',
    },
    tags: ['bloquear', 'block', 'duas criaturas', 'two creatures'],
  },
  {
    id: 'landfall',
    categoria: 'palavras',
    original: 'Landfall',
    nome: { pt: 'Aterragem', en: 'Landfall' },
    definicao: {
      pt: 'Dá um efeito toda vez que um terreno entra no campo de batalha sob seu controle.',
      en: 'Triggers whenever a land you control enters the battlefield.',
    },
    tags: ['terreno', 'land', 'entrar', 'enters'],
  },
  {
    id: 'affinity',
    categoria: 'palavras',
    original: 'Affinity',
    nome: { pt: 'Afinidade', en: 'Affinity' },
    definicao: {
      pt: 'A mágica custa {1} a menos para cada permanente do tipo indicado que você controla. Exemplo: afinidade por artefatos.',
      en: 'The spell costs {1} less for each permanent of the indicated kind you control. Example: affinity for artifacts.',
    },
    tags: ['artefato', 'artifact', 'custo', 'cost', 'desconto', 'discount'],
  },
  {
    id: 'investigate',
    categoria: 'palavras',
    original: 'Investigate',
    nome: { pt: 'Investigar', en: 'Investigate' },
    definicao: {
      pt: 'Crie uma ficha de Pista. Ela é um artefato com “{2}, sacrifique este artefato: compre um card”.',
      en: 'Create a Clue token. It’s an artifact with “{2}, Sacrifice this artifact: Draw a card.”',
    },
    tags: ['pista', 'clue', 'ficha', 'token', 'comprar', 'draw'],
  },
  {
    id: 'equip',
    categoria: 'palavras',
    original: 'Equip',
    nome: { pt: 'Equipar', en: 'Equip' },
    definicao: {
      pt: 'Pague o custo para anexar este Equipamento a uma criatura sua. Só pode ser feito quando você poderia conjurar um feitiço. Se a criatura sair, o Equipamento fica no campo de batalha.',
      en: 'Pay the cost to attach this Equipment to a creature you control. Only as a sorcery. If the creature leaves, the Equipment stays on the battlefield.',
    },
    tags: ['equipamento', 'equipment', 'anexar', 'attach', 'criatura equipada', 'equipped creature', 'artefato', 'artifact'],
  },
  {
    id: 'attach',
    categoria: 'regras',
    original: 'Attach',
    nome: { pt: 'Anexar', en: 'Attach' },
    definicao: {
      pt: 'Prender uma Aura, um Equipamento ou uma Fortificação a outro objeto, como uma criatura. Ele passa a afetar esse objeto.',
      en: 'To put an Aura, Equipment or Fortification on another object, such as a creature. It then affects that object.',
    },
    tags: ['equipar', 'equip', 'aura', 'encantar', 'enchant', 'equipamento', 'equipment'],
  },
  {
    id: 'exile',
    categoria: 'regras',
    original: 'Exile',
    nome: { pt: 'Exilar', en: 'Exile' },
    definicao: {
      pt: 'Colocar um card na zona de exílio, fora do jogo. Ele não vai para o cemitério e, em geral, não volta.',
      en: 'To put a card into the exile zone, out of the game. It doesn’t go to the graveyard and usually doesn’t come back.',
    },
    tags: ['exílio', 'exile', 'remover', 'remove', 'cemitério', 'graveyard'],
  },
  {
    id: 'earthbend',
    categoria: 'palavras',
    original: 'Earthbend',
    nome: { pt: 'Earthbend', en: 'Earthbend' },
    adaptacao: 'Dobrar terra',
    definicao: {
      pt: 'Um terreno seu escolhido como alvo se torna uma criatura 0/0 com ímpeto, que continua sendo terreno, e recebe a quantidade indicada de marcadores +1/+1. Quando ele morre ou é exilado, volta ao campo de batalha virado.',
      en: 'Target land you control becomes a 0/0 creature with haste that’s still a land, and gets the indicated number of +1/+1 counters. When it dies or is exiled, return it to the battlefield tapped.',
    },
    tags: ['dobra', 'bend', 'terra', 'earth', 'terreno', 'land', 'avatar'],
  },
  {
    id: 'waterbend',
    categoria: 'palavras',
    original: 'Waterbend',
    nome: { pt: 'Waterbend', en: 'Waterbend' },
    adaptacao: 'Dobrar água',
    definicao: {
      pt: 'Ao pagar um custo de waterbend, você pode virar artefatos e criaturas seus para ajudar. Cada um paga {1}.',
      en: 'While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.',
    },
    tags: ['dobra', 'bend', 'água', 'water', 'virar', 'tap', 'avatar'],
  },
  {
    id: 'airbend',
    categoria: 'palavras',
    original: 'Airbend',
    nome: { pt: 'Airbend', en: 'Airbend' },
    adaptacao: 'Dobrar ar',
    definicao: {
      pt: 'Exile a permanente ou mágica escolhida. Enquanto ela estiver exilada, o dono pode conjurá-la por {2} em vez do custo de mana.',
      en: 'Exile the chosen permanent or spell. While it’s exiled, its owner may cast it for {2} rather than its mana cost.',
    },
    tags: ['dobra', 'bend', 'ar', 'air', 'exílio', 'exile', 'avatar'],
  },
  {
    id: 'firebending',
    categoria: 'palavras',
    original: 'Firebending',
    nome: { pt: 'Firebending', en: 'Firebending' },
    adaptacao: 'Dobra de fogo',
    definicao: {
      pt: 'Toda vez que esta criatura ataca, adicione a quantidade indicada de mana vermelho. Esse mana não se perde até o fim do combate.',
      en: 'Whenever this creature attacks, add the indicated amount of red mana. You don’t lose this mana until end of combat.',
    },
    tags: ['dobra', 'bend', 'fogo', 'fire', 'mana vermelho', 'red mana', 'atacar', 'attack', 'avatar'],
  },
  {
    id: 'ascend',
    categoria: 'palavras',
    original: 'Ascend',
    nome: { pt: 'Ascender', en: 'Ascend' },
    definicao: {
      pt: 'Se você controlar dez ou mais permanentes, recebe a bênção da cidade pelo resto do jogo.',
      en: 'If you control ten or more permanents, you get the city’s blessing for the rest of the game.',
    },
    variacoes: [
      { original: 'City’s blessing', nome: { pt: 'Bênção da cidade', en: 'City’s blessing' },
        detalhe: { pt: 'O que você recebe quando controla dez ou mais permanentes e tem um card com Ascender. Depois de recebida, fica com você até o fim do jogo, mesmo que suas permanentes diminuam. Os cards dizem o que muda quando você tem a bênção.', en: 'What you get by controlling ten or more permanents with an Ascend card. Once you have it, you keep it for the rest of the game, even if your permanents drop. Cards say what changes while you have it.' },
      },
    ],
    tags: ['bênção da cidade', 'city’s blessing', 'dez permanentes', 'ten permanents'],
  },
  {
    id: 'battle',
    categoria: 'tipos',
    original: 'Battle',
    nome: { pt: 'Batalha', en: 'Battle' },
    definicao: {
      pt: 'Tipo de card. Ao entrar no campo de batalha, um Cerco tem marcadores de defesa e você escolhe um oponente para protegê-lo. Os jogadores podem atacá-lo. Quando perde o último marcador, é derrotado: você o exila e o conjura do outro lado.',
      en: 'A card type. When a Siege enters, it has defense counters and you choose an opponent to protect it. Players can attack it. When it loses its last counter it’s defeated: exile it, then cast it transformed.',
    },
    tags: ['cerco', 'siege', 'invasão', 'invasion', 'defesa', 'defense', 'atacar', 'attack'],
  },
  {
    id: 'room',
    categoria: 'tipos',
    original: 'Room',
    nome: { pt: 'Room', en: 'Room' },
    adaptacao: 'Sala',
    definicao: {
      pt: 'Subtipo de encantamento com duas portas. Você conjura uma das metades, e essa porta entra destrancada. Depois, quando poderia conjurar um feitiço, pode pagar o custo da outra porta para destrancá-la.',
      en: 'An enchantment subtype with two doors. You cast either half, and that door enters unlocked. Later, as a sorcery, you may pay the other door’s cost to unlock it.',
    },
    tags: ['sala', 'porta', 'door', 'destrancar', 'unlock', 'encantamento', 'enchantment'],
  },
  {
    id: 'collect-evidence',
    categoria: 'palavras',
    original: 'Collect evidence',
    nome: { pt: 'Obter indícios', en: 'Collect evidence' },
    definicao: {
      pt: 'Exile cards do seu cemitério cuja soma do valor de mana seja igual ou maior que o número indicado.',
      en: 'Exile cards from your graveyard with total mana value equal to or greater than the indicated number.',
    },
    tags: ['evidência', 'evidence', 'indício', 'cemitério', 'graveyard', 'exilar', 'exile', 'coletar'],
  },
  {
    id: 'venture-into-the-dungeon',
    categoria: 'regras',
    original: 'Venture into the dungeon',
    nome: { pt: 'Aventurar-se na masmorra', en: 'Venture into the dungeon' },
    definicao: {
      pt: 'Entre na primeira sala de uma masmorra ou avance para a próxima. Cada sala dá um efeito. A masmorra fica fora do jogo, ao seu lado.',
      en: 'Enter the first room of a dungeon or move to the next one. Each room gives an effect. The dungeon stays outside the game, next to you.',
    },
    tags: ['masmorra', 'dungeon', 'sala', 'room', 'aventurar', 'venture'],
  },
  {
    id: 'monarch',
    categoria: 'regras',
    original: 'Monarch',
    nome: { pt: 'Monarca', en: 'Monarch' },
    definicao: {
      pt: 'Quem é o monarca compra um card no início da própria etapa final. Se uma criatura causar dano de combate ao monarca, o controlador dela se torna o monarca.',
      en: 'The monarch draws a card at the beginning of their end step. If a creature deals combat damage to the monarch, its controller becomes the monarch.',
    },
    tags: ['coroa', 'crown', 'comprar', 'draw', 'dano de combate', 'combat damage'],
  },
  {
    id: 'initiative',
    categoria: 'regras',
    original: 'Initiative',
    nome: { pt: 'Dianteira', en: 'Initiative' },
    definicao: {
      pt: 'Quem assume a dianteira se aventura na Cidade Subterrânea e, enquanto estiver na dianteira, avança nela no início da própria manutenção. Se uma criatura causar dano de combate a esse jogador, o controlador dela assume a dianteira.',
      en: 'Taking the initiative ventures into the Undercity, and you venture again at the beginning of your upkeep. If a creature deals combat damage to that player, its controller takes the initiative.',
    },
    tags: ['iniciativa', 'masmorra', 'dungeon', 'undercity', 'cidade subterrânea', 'dano de combate', 'combat damage'],
  },
  {
    id: 'double-strike',
    categoria: 'palavras',
    original: 'Double strike',
    nome: { pt: 'Golpe duplo', en: 'Double strike' },
    definicao: {
      pt: 'Causa dano de combate duas vezes: uma junto com as criaturas com iniciativa e outra junto com as demais.',
      en: 'Deals combat damage twice: once with first strike creatures and again with the rest.',
    },
    tags: ['iniciativa', 'first strike', 'dano', 'damage', 'combate', 'combat'],
  },
  {
    id: 'evoke',
    categoria: 'palavras',
    original: 'Evoke',
    nome: { pt: 'Evocar', en: 'Evoke' },
    definicao: {
      pt: 'Você pode conjurar esta mágica pagando o custo de evocar. Se fizer isso, a criatura é sacrificada quando entra no campo de batalha, mas os efeitos de entrada acontecem mesmo assim.',
      en: 'You may cast this spell for its evoke cost. If you do, the creature is sacrificed when it enters, but its enter effects still happen.',
    },
    tags: ['sacrificar', 'sacrifice', 'barato', 'cheap', 'entrar', 'enters'],
  },
  {
    id: 'decayed',
    categoria: 'palavras',
    original: 'Decayed',
    nome: { pt: 'Decomposto', en: 'Decayed' },
    definicao: {
      pt: 'Esta criatura não pode bloquear. Quando ela ataca, sacrifique-a no fim do combate.',
      en: 'This creature can’t block. When it attacks, sacrifice it at end of combat.',
    },
    tags: ['zumbi', 'zombie', 'bloquear', 'block', 'sacrificar', 'sacrifice', 'ficha', 'token'],
  },
  {
    id: 'cycling',
    categoria: 'palavras',
    original: 'Cycling',
    nome: { pt: 'Reciclar', en: 'Cycling' },
    definicao: {
      pt: 'Pague o custo de reciclar e descarte este card da mão: compre um card.',
      en: 'Pay the cycling cost and discard this card from your hand: draw a card.',
    },
    variacoes: [
      { original: 'Slivercycling', nome: { pt: 'Reciclar Fractius', en: 'Slivercycling' },
        detalhe: { pt: 'Em vez de comprar um card, você procura no grimório um card de Fractius.', en: 'Instead of drawing, search for a Sliver card.' },
      },
      { original: 'Wizardcycling', nome: { pt: 'Reciclar mago', en: 'Wizardcycling' },
        detalhe: { pt: 'Em vez de comprar um card, você procura no grimório um card de Mago.', en: 'Instead of drawing, search for a Wizard card.' },
      },
      { original: 'Halflingcycling', nome: { pt: 'Halflingcycling', en: 'Halflingcycling' },
        detalhe: { pt: 'Em vez de comprar um card, você procura no grimório um card de Pequenino. Sem nome oficial em português; adaptação: Reciclar Pequenino.', en: 'Instead of drawing, search for a Halfling card.' },
      },
    ],
    tags: ['descartar', 'discard', 'comprar', 'draw', 'trocar', 'swap', 'pequenino', 'halfling', 'hobbit', 'fractius', 'sliver', 'mago', 'wizard'],
  },
  {
    id: 'discard',
    categoria: 'regras',
    original: 'Discard',
    nome: { pt: 'Descartar', en: 'Discard' },
    definicao: {
      pt: 'Mover um card da sua mão para o cemitério.',
      en: 'To move a card from your hand to your graveyard.',
    },
    tags: ['mão', 'hand', 'cemitério', 'graveyard', 'loucura', 'madness'],
  },
  {
    id: 'empower-jace',
    categoria: 'palavras',
    original: 'Empower Jace',
    nome: { pt: 'Empower Jace', en: 'Empower Jace' },
    adaptacao: 'Empoderar Jace',
    definicao: {
      pt: 'Coloque a quantidade indicada de marcadores de lealdade em uma ficha de Jace que você controla. Se não tiver uma, crie antes uma ficha de planeswalker Jace azul com “−1: Vigiar 1” e “−3: Compre um card”.',
      en: 'Put the indicated number of loyalty counters on a Jace token you control. If you don’t control one, first create a blue Jace planeswalker token with “−1: Surveil 1” and “−3: Draw a card.”',
    },
    tags: ['empoderar', 'jace', 'planeswalker', 'lealdade', 'loyalty', 'ficha', 'token', 'reality fracture'],
  },
  {
    id: 'prowess',
    categoria: 'palavras',
    original: 'Prowess',
    nome: { pt: 'Destreza', en: 'Prowess' },
    definicao: {
      pt: 'Toda vez que você conjurar uma mágica que não seja de criatura, esta criatura recebe +1/+1 até o final do turno.',
      en: 'Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.',
    },
    tags: ['mágica', 'spell', 'instantânea', 'instant', 'feitiço', 'sorcery', '+1/+1'],
  },
  {
    id: 'annihilator',
    categoria: 'palavras',
    original: 'Annihilator',
    nome: { pt: 'Aniquilador', en: 'Annihilator' },
    definicao: {
      pt: 'Toda vez que esta criatura ataca, o jogador defensor sacrifica a quantidade indicada de permanentes.',
      en: 'Whenever this creature attacks, the defending player sacrifices the indicated number of permanents.',
    },
    tags: ['eldrazi', 'sacrificar', 'sacrifice', 'atacar', 'attack'],
  },
  {
    id: 'delve',
    categoria: 'palavras',
    original: 'Delve',
    nome: { pt: 'Esquadrinhar', en: 'Delve' },
    definicao: {
      pt: 'Cada card que você exila do seu cemitério ao conjurar esta mágica paga {1} do custo.',
      en: 'Each card you exile from your graveyard while casting this spell pays for {1}.',
    },
    tags: ['cemitério', 'graveyard', 'exilar', 'exile', 'desconto', 'discount'],
  },
  {
    id: 'madness',
    categoria: 'palavras',
    original: 'Madness',
    nome: { pt: 'Loucura', en: 'Madness' },
    definicao: {
      pt: 'Se você descartar este card, ele vai para o exílio. Então, você pode conjurá-lo pelo custo de loucura ou colocá-lo no cemitério.',
      en: 'If you discard this card, it goes to exile instead. Then you may cast it for its madness cost or put it into your graveyard.',
    },
    tags: ['descartar', 'discard', 'exílio', 'exile'],
  },
  {
    id: 'undying',
    categoria: 'palavras',
    original: 'Undying',
    nome: { pt: 'Imortal', en: 'Undying' },
    definicao: {
      pt: 'Quando esta criatura morrer, se não tinha marcador +1/+1, ela volta ao campo de batalha com um marcador +1/+1.',
      en: 'When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield with a +1/+1 counter.',
    },
    tags: ['morrer', 'dies', 'voltar', 'return', 'marcador', 'counter', 'persistir', 'persist'],
  },
  {
    id: 'persist',
    categoria: 'palavras',
    original: 'Persist',
    nome: { pt: 'Persistir', en: 'Persist' },
    definicao: {
      pt: 'Quando esta criatura morrer, se não tinha marcador −1/−1, ela volta ao campo de batalha com um marcador −1/−1.',
      en: 'When this creature dies, if it had no −1/−1 counters on it, return it to the battlefield with a −1/−1 counter.',
    },
    tags: ['morrer', 'dies', 'voltar', 'return', 'marcador', 'counter', 'imortal', 'undying'],
  },
  {
    id: 'storm',
    categoria: 'palavras',
    original: 'Storm',
    nome: { pt: 'Rajada', en: 'Storm' },
    definicao: {
      pt: 'Quando você conjurar esta mágica, copie-a uma vez para cada mágica conjurada antes dela neste turno. Pode escolher novos alvos para as cópias.',
      en: 'When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.',
    },
    tags: ['tempestade', 'cópia', 'copy', 'mágica', 'spell'],
  },
  {
    id: 'suspend',
    categoria: 'palavras',
    original: 'Suspend',
    nome: { pt: 'Suspender', en: 'Suspend' },
    definicao: {
      pt: 'Em vez de conjurar da mão, pague o custo de suspender e exile o card com a quantidade indicada de marcadores de tempo. No início da sua manutenção, remova um. Quando sair o último, conjure-o sem pagar o custo de mana.',
      en: 'Rather than cast it from your hand, pay its suspend cost and exile it with the indicated number of time counters. At the beginning of your upkeep, remove one. When the last is removed, cast it without paying its mana cost.',
    },
    tags: ['tempo', 'time', 'exílio', 'exile', 'marcador', 'counter', 'esperar', 'wait'],
  },
  {
    id: 'infect',
    categoria: 'palavras',
    original: 'Infect',
    nome: { pt: 'Infectar', en: 'Infect' },
    definicao: {
      pt: 'Esta criatura causa dano a criaturas na forma de marcadores −1/−1 e a jogadores na forma de marcadores de veneno. Quem tiver dez ou mais marcadores de veneno perde o jogo.',
      en: 'This creature deals damage to creatures as −1/−1 counters and to players as poison counters. A player with ten poison counters loses.',
    },
    tags: ['veneno', 'poison', 'marcador', 'counter', 'phyrexia', 'tóxico', 'toxic'],
  },
  {
    id: 'changeling',
    categoria: 'palavras',
    original: 'Changeling',
    nome: { pt: 'Morfoloide', en: 'Changeling' },
    definicao: {
      pt: 'Este card é de todos os tipos de criatura ao mesmo tempo.',
      en: 'This card is every creature type.',
    },
    tags: ['tipo de criatura', 'creature type', 'todos', 'all'],
  },
  {
    id: 'cumulative-upkeep',
    categoria: 'palavras',
    original: 'Cumulative upkeep',
    nome: { pt: 'Manutenção cumulativa', en: 'Cumulative upkeep' },
    definicao: {
      pt: 'No início da sua manutenção, coloque um marcador de tempo nesta permanente. Depois, pague o custo uma vez para cada marcador, ou sacrifique-a.',
      en: 'At the beginning of your upkeep, put an age counter on this permanent. Then pay its cost once for each counter on it, or sacrifice it.',
    },
    tags: ['manutenção', 'upkeep', 'marcador', 'counter', 'sacrificar', 'sacrifice'],
  },
  {
    id: 'mutate',
    categoria: 'palavras',
    original: 'Mutate',
    nome: { pt: 'Mutação', en: 'Mutate' },
    definicao: {
      pt: 'Se conjurar pelo custo de mutação, coloque o card por cima ou por baixo de uma criatura sua que não seja Humano. Elas se tornam uma só criatura, com as características do card de cima e as habilidades de todos.',
      en: 'If you cast it for its mutate cost, put it over or under a non-Human creature you own. They become one creature with the top card’s characteristics plus all their abilities.',
    },
    tags: ['juntar', 'merge', 'humano', 'human', 'criatura', 'creature'],
  },
  {
    id: 'foretell',
    categoria: 'palavras',
    original: 'Foretell',
    nome: { pt: 'Profetizar', en: 'Foretell' },
    definicao: {
      pt: 'Durante o seu turno, você pode pagar {2} e exilar este card da mão com a face voltada para baixo. Em um turno seguinte, pode conjurá-lo pelo custo de profetizar.',
      en: 'During your turn, you may pay {2} and exile this card from your hand face down. On a later turn, you may cast it for its foretell cost.',
    },
    tags: ['exílio', 'exile', 'face para baixo', 'face down', 'depois', 'later'],
  },
  {
    id: 'daybound',
    categoria: 'palavras',
    original: 'Daybound',
    nome: { pt: 'Diurno e noturno', en: 'Daybound and nightbound' },
    definicao: {
      pt: 'Cards de duas faces que mudam com o dia e a noite. Se for dia e um jogador não conjurar nenhuma mágica no próprio turno, torna-se noite. Se for noite e um jogador conjurar duas ou mais mágicas no próprio turno, torna-se dia.',
      en: 'Double-faced cards that change with day and night. If it’s day and a player casts no spells during their own turn, it becomes night. If it’s night and a player casts two or more spells during their own turn, it becomes day.',
    },
    variacoes: [
      { original: 'Daybound', nome: { pt: 'Diurno', en: 'Daybound' },
        detalhe: { pt: 'Lado de dia. Quando anoitece, o card se transforma no lado noturno.', en: 'Day side. Transforms when it becomes night.' },
      },
      { original: 'Nightbound', nome: { pt: 'Noturno', en: 'Nightbound' },
        detalhe: { pt: 'Lado de noite. Quando amanhece, o card volta para o lado diurno.', en: 'Night side. Transforms back when it becomes day.' },
      },
    ],
    tags: ['dia', 'day', 'noite', 'night', 'lobisomem', 'werewolf', 'transformar', 'transform', 'duas faces', 'double-faced'],
  },
  {
    id: 'cipher',
    categoria: 'palavras',
    original: 'Cipher',
    nome: { pt: 'Cifrar', en: 'Cipher' },
    definicao: {
      pt: 'Depois que a mágica resolver, você pode exilá-la cifrada numa criatura sua. Toda vez que essa criatura causar dano de combate a um jogador, você pode conjurar uma cópia da mágica sem pagar.',
      en: 'After the spell resolves, you may exile it encoded on a creature you control. Whenever that creature deals combat damage to a player, you may cast a copy of the spell for free.',
    },
    tags: ['cópia', 'copy', 'dano de combate', 'combat damage', 'exílio', 'exile'],
  },
  {
    id: 'behold',
    categoria: 'palavras',
    original: 'Behold',
    nome: { pt: 'Behold', en: 'Behold' },
    adaptacao: 'Exibir',
    definicao: {
      pt: 'Escolha uma permanente do tipo indicado que você controla ou revele um card desse tipo da sua mão. Costuma aparecer como custo adicional de uma mágica.',
      en: 'Choose a permanent of the indicated type you control or reveal a card of that type from your hand. It usually appears as an additional cost of a spell.',
    },
    tags: ['exibir', 'contemplar', 'revelar', 'reveal', 'mão', 'hand', 'dragão', 'dragon', 'custo adicional', 'additional cost'],
  },
  {
    id: 'the-ring-tempts-you',
    categoria: 'regras',
    original: 'The Ring tempts you',
    nome: { pt: 'O Anel tenta você', en: 'The Ring tempts you' },
    definicao: {
      pt: 'Escolha uma criatura sua para ser o Guardião do Anel. A cada vez que o Anel tenta você, o Anel ganha mais uma habilidade, até quatro: o Guardião é lendário e não pode ser bloqueado por criaturas com poder maior; quando ataca, você compra um card e descarta um; a criatura que o bloquear é sacrificada no fim do combate; quando causa dano de combate a um jogador, cada oponente perde 3 pontos de vida.',
      en: 'Choose a creature you control as your Ring-bearer. Each time the Ring tempts you, the Ring gains its next ability, up to four: your Ring-bearer is legendary and can’t be blocked by creatures with greater power; when it attacks, draw a card, then discard a card; a creature that blocks it is sacrificed at end of combat; when it deals combat damage to a player, each opponent loses 3 life.',
    },
    tags: ['anel', 'ring', 'tentar', 'tempt', 'guardião do anel', 'ring-bearer', 'senhor dos anéis', 'lord of the rings'],
  },
  {
    id: 'recruit',
    categoria: 'palavras',
    original: 'Recruit',
    nome: { pt: 'Recruit', en: 'Recruit' },
    adaptacao: 'Recrutar',
    definicao: {
      pt: 'Compre um card e depois descarte um card. Se o card descartado não for terreno, crie uma ficha de criatura Humano Soldado branca 1/1.',
      en: 'Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.',
    },
    tags: ['recrutar', 'comprar', 'draw', 'descartar', 'discard', 'ficha', 'token', 'soldado', 'soldier', 'hobbit'],
  },
  {
    id: 'storied',
    categoria: 'palavras',
    original: 'Storied',
    nome: { pt: 'Storied', en: 'Storied' },
    adaptacao: 'Célebre',
    definicao: {
      pt: 'Dá a você uma história duradoura. Para ter, você precisa controlar ao mesmo tempo três ou mais permanentes entre artefatos, permanentes lendárias e Sagas, em qualquer combinação. Exemplo: um artefato, uma criatura lendária e uma Saga. Uma permanente que é artefato e lendária conta uma vez só. Depois de conseguir, você tem a história duradoura pelo resto do jogo, mesmo que perca essas permanentes.',
      en: 'Checks whether you have an enduring story. To get one, you must control three or more permanents at the same time among artifacts, legendary permanents and Sagas, in any combination. Example: one artifact, one legendary creature and one Saga. A permanent that is both an artifact and legendary counts once. Once you have it, you keep the enduring story for the rest of the game, even if you lose those permanents.',
    },
    variacoes: [
      { original: 'Enduring story', nome: { pt: 'História duradoura', en: 'Enduring story' },
        detalhe: { pt: 'O que você ganha ao cumprir a condição de Storied. Os cards dizem o que fica mais forte quando você tem uma história duradoura. Sem nome oficial em português; adaptação nossa.', en: 'What you get by meeting the Storied condition. Cards say what gets stronger while you have an enduring story.' },
      },
    ],
    tags: ['célebre', 'histórico', 'historic', 'história', 'story', 'história duradoura', 'enduring story', 'lendário', 'legendary', 'saga', 'artefato', 'artifact', 'hobbit'],
  },
  {
    id: 'prepared',
    categoria: 'palavras',
    original: 'Prepared',
    nome: { pt: 'Prepared', en: 'Prepared' },
    adaptacao: 'Preparada',
    definicao: {
      pt: 'Enquanto esta criatura estiver preparada, você pode conjurar uma cópia da mágica impressa no card dela. Ao fazer isso, ela deixa de estar preparada. O próprio card diz quando ela fica preparada.',
      en: 'While this creature is prepared, you may cast a copy of the spell printed with it. Doing so unprepares it. The card itself says when it becomes prepared.',
    },
    tags: ['preparado', 'preparar', 'cópia', 'copy', 'mágica', 'spell', 'strixhaven', 'reality fracture'],
  },
  {
    id: 'threshold',
    categoria: 'palavras',
    original: 'Threshold',
    nome: { pt: 'Limiar', en: 'Threshold' },
    definicao: {
      pt: 'Dá um efeito extra enquanto houver sete ou mais cards no seu cemitério.',
      en: 'Gives an extra effect as long as there are seven or more cards in your graveyard.',
    },
    tags: ['cemitério', 'graveyard', 'sete cards', 'seven cards'],
  },
  {
    id: 'ferocious',
    categoria: 'palavras',
    original: 'Ferocious',
    nome: { pt: 'Feroz', en: 'Ferocious' },
    definicao: {
      pt: 'Dá um efeito extra se você controlar uma criatura com poder 4 ou maior.',
      en: 'Gives an extra effect if you control a creature with power 4 or greater.',
    },
    tags: ['poder', 'power', 'criatura grande', 'big creature'],
  },
  {
    id: 'commit-a-crime',
    categoria: 'regras',
    original: 'Commit a crime',
    nome: { pt: 'Cometer um crime', en: 'Commit a crime' },
    definicao: {
      pt: 'Você comete um crime quando escolhe como alvo de uma mágica ou habilidade sua um oponente, qualquer coisa que um oponente controle ou um card no cemitério de um oponente. Cards dizem o que acontece toda vez que você comete um crime.',
      en: 'You commit a crime when a spell or ability you control targets an opponent, anything an opponent controls, or a card in an opponent’s graveyard. Cards say what happens whenever you commit a crime.',
    },
    tags: ['crime', 'alvo', 'target', 'oponente', 'opponent', 'fora da lei', 'outlaw', 'thunder junction'],
  },
  {
    id: 'evolve',
    categoria: 'palavras',
    original: 'Evolve',
    nome: { pt: 'Evoluir', en: 'Evolve' },
    definicao: {
      pt: 'Toda vez que outra criatura entrar no campo de batalha sob seu controle, se o poder ou a resistência dela for maior que o desta criatura, coloque um marcador +1/+1 nesta criatura.',
      en: 'Whenever another creature enters the battlefield under your control, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.',
    },
    tags: ['marcador', 'counter', '+1/+1', 'crescer', 'grow', 'poder', 'power', 'resistência', 'toughness', 'simic', 'ravnica'],
  },
  {
    id: 'meld',
    categoria: 'palavras',
    original: 'Meld',
    nome: { pt: 'Fundir', en: 'Meld' },
    definicao: {
      pt: 'Dois cards específicos se juntam em um só. Quando a condição escrita no card é cumprida e você é dono dos dois e controla os dois, exile-os e coloque-os no campo de batalha juntos, com o verso para cima, formando um único permanente maior, como Bruna e Gisela, que se fundem em Brisela. O card parceiro avisa “Funde-se com…”. Se o permanente fundido sair do campo de batalha, os dois cards vão juntos, separados de novo.',
      en: 'Two specific cards join into one. When the condition written on the card is met and you own and control both, exile them and put them onto the battlefield together, back face up, as one bigger permanent, like Bruna and Gisela melding into Brisela. The partner card says “Melds with…”. If the melded permanent leaves the battlefield, both cards go together, separate again.',
    },
    tags: ['fundir', 'meld', 'juntar', 'merge', 'combinar', 'combine', 'verso', 'back face', 'exilar', 'exile', 'brisela', 'bruna', 'gisela', 'urza'],
  },
  {
    id: 'living-weapon',
    categoria: 'palavras',
    original: 'Living weapon',
    nome: { pt: 'Arma viva', en: 'Living weapon' },
    definicao: {
      pt: 'Quando este Equipamento entrar no campo de batalha, crie uma ficha de criatura Germe Phyrexiano preta 0/0 e anexe o Equipamento a ela. O Germe sozinho morreria por ter resistência 0, mas sobrevive com o bônus do Equipamento. Se o Germe morrer, o Equipamento continua no campo e pode ser equipado em outra criatura pagando o custo de equipar.',
      en: 'When this Equipment enters the battlefield, create a 0/0 black Phyrexian Germ creature token and attach this Equipment to it. On its own the Germ would die with 0 toughness, but it survives with the Equipment’s bonus. If the Germ dies, the Equipment stays on the battlefield and can be attached to another creature by paying its equip cost.',
    },
    tags: ['equipamento', 'equipment', 'equipar', 'equip', 'germe', 'germ', 'ficha', 'token', 'phyrexiano', 'phyrexian', 'anexar', 'attach'],
  },
  {
    id: 'creature',
    categoria: 'tipos',
    original: 'Creature',
    nome: { pt: 'Criatura', en: 'Creature' },
    definicao: {
      pt: 'Tipo de card que fica no campo de batalha e pode atacar e bloquear. Tem poder e resistência, os números no canto de baixo do card. Uma criatura que acabou de entrar só pode atacar ou usar habilidades com o símbolo de virar no seu próximo turno, a menos que tenha ímpeto.',
      en: 'A card type that stays on the battlefield and can attack and block. It has power and toughness, the numbers in the bottom corner. A creature that just came in can’t attack or use tap abilities until your next turn unless it has haste.',
    },
    tags: ['tipo', 'type', 'atacar', 'attack', 'bloquear', 'block', 'poder', 'power', 'resistência', 'toughness'],
  },
  {
    id: 'legendary',
    categoria: 'tipos',
    original: 'Legendary',
    nome: { pt: 'Lendário', en: 'Legendary' },
    definicao: {
      pt: 'Supertipo que aparece antes do tipo, como em “Criatura Lendária”. Você não pode controlar duas permanentes lendárias com o mesmo nome ao mesmo tempo: se isso acontecer, escolha uma e coloque a outra no cemitério.',
      en: 'A supertype shown before the type, as in “Legendary Creature.” You can’t control two legendary permanents with the same name: if it happens, choose one and put the other into the graveyard.',
    },
    tags: ['lendária', 'supertipo', 'supertype', 'comandante', 'commander', 'nome igual', 'same name'],
  },
  {
    id: 'planeswalker',
    categoria: 'tipos',
    original: 'Planeswalker',
    nome: { pt: 'Planeswalker', en: 'Planeswalker' },
    definicao: {
      pt: 'Tipo de card que representa um aliado poderoso. Entra com marcadores de lealdade e, uma vez por turno, quando você poderia conjurar um feitiço, pode usar uma das habilidades dele: as com “+” dão lealdade, as com “−” gastam. Se a lealdade chegar a zero, ele vai para o cemitério. Pode ser atacado, e o dano tira lealdade.',
      en: 'A card type that stands for a powerful ally. It enters with loyalty counters and, once per turn as a sorcery, you may use one of its abilities: “+” ones add loyalty, “−” ones spend it. At zero loyalty it goes to the graveyard. It can be attacked, and damage removes loyalty.',
    },
    tags: ['lealdade', 'loyalty', 'tipo', 'type', 'jace', 'marcador', 'counter'],
  },
  {
    id: 'instant',
    categoria: 'tipos',
    original: 'Instant',
    nome: { pt: 'Mágica instantânea', en: 'Instant' },
    definicao: {
      pt: 'Tipo de card que você pode conjurar a qualquer momento, até no turno do oponente ou em resposta a outra mágica. Faz o efeito e vai para o cemitério.',
      en: 'A card type you can cast at any time, even on an opponent’s turn or in response to another spell. It does its effect and goes to the graveyard.',
    },
    tags: ['instantânea', 'instante', 'tipo', 'type', 'resposta', 'response', 'pilha', 'stack', 'lampejo', 'flash'],
  },
  {
    id: 'sorcery',
    categoria: 'tipos',
    original: 'Sorcery',
    nome: { pt: 'Feitiço', en: 'Sorcery' },
    definicao: {
      pt: 'Tipo de card que você só pode conjurar no seu turno, na fase principal, com a pilha vazia. Faz o efeito e vai para o cemitério.',
      en: 'A card type you can cast only during your own main phase while the stack is empty. It does its effect and goes to the graveyard.',
    },
    tags: ['tipo', 'type', 'fase principal', 'main phase', 'pilha', 'stack'],
  },
  {
    id: 'land',
    categoria: 'tipos',
    original: 'Land',
    nome: { pt: 'Terreno', en: 'Land' },
    definicao: {
      pt: 'Tipo de card que serve para gerar mana, a energia usada para pagar o custo dos outros cards. Não é conjurado: você joga um terreno por turno, no seu turno, sem pagar nada. Para gerar mana, em geral, você vira o terreno. Os básicos são Planície (branco), Ilha (azul), Pântano (preto), Montanha (vermelho) e Floresta (verde). Existe também o Ermo, um terreno básico que gera mana incolor, que não é de nenhuma das cinco cores.',
      en: 'A card type that makes mana, the resource used to pay for other cards. It isn’t cast: you play one land per turn, on your turn, for free. To make mana you usually tap it. The basics are Plains (white), Island (blue), Swamp (black), Mountain (red) and Forest (green). There is also Wastes, a basic land that makes colorless mana, which isn’t any of the five colors.',
    },
    tags: ['mana', 'tipo', 'type', 'básico', 'basic', 'planície', 'plains', 'ilha', 'island', 'pântano', 'swamp', 'montanha', 'mountain', 'floresta', 'forest', 'ermo', 'wastes', 'incolor', 'colorless', 'virar', 'tap'],
  },
  {
    id: 'artifact',
    categoria: 'tipos',
    original: 'Artifact',
    nome: { pt: 'Artefato', en: 'Artifact' },
    definicao: {
      pt: 'Tipo de card que representa objetos e máquinas. Fica no campo de batalha e, em geral, não tem cor. Equipamentos e Veículos são artefatos.',
      en: 'A card type that stands for objects and machines. It stays on the battlefield and is usually colorless. Equipment and Vehicles are artifacts.',
    },
    tags: ['tipo', 'type', 'equipamento', 'equipment', 'veículo', 'vehicle', 'incolor', 'colorless', 'tesouro', 'treasure', 'pista', 'clue'],
  },
  {
    id: 'enchantment',
    categoria: 'tipos',
    original: 'Enchantment',
    nome: { pt: 'Encantamento', en: 'Enchantment' },
    definicao: {
      pt: 'Tipo de card que representa um efeito mágico duradouro. Fica no campo de batalha. Uma Aura é um encantamento que se prende a outra coisa, como uma criatura, e Sagas também são encantamentos.',
      en: 'A card type that stands for a lasting magical effect. It stays on the battlefield. An Aura is an enchantment attached to something else, like a creature, and Sagas are enchantments too.',
    },
    tags: ['tipo', 'type', 'aura', 'saga', 'encantar', 'enchant'],
  },
  {
    id: 'power-toughness',
    categoria: 'regras',
    original: 'Power and toughness',
    nome: { pt: 'Poder e resistência', en: 'Power and toughness' },
    definicao: {
      pt: 'Os dois números no canto de baixo de uma criatura, como 2/3. O primeiro é o poder: quanto dano ela causa em combate. O segundo é a resistência: quanto dano ela aguenta no turno antes de morrer. O dano some no fim do turno. Já os marcadores +1/+1 e −1/−1 mudam esses números de forma permanente.',
      en: 'The two numbers in a creature’s bottom corner, like 2/3. The first is power: how much damage it deals in combat. The second is toughness: how much damage it can take in a turn before it dies. Damage wears off at end of turn, while +1/+1 and −1/−1 counters change the numbers for good.',
    },
    tags: ['poder', 'power', 'resistência', 'toughness', 'força', 'dano', 'damage', 'criatura', 'creature', '2/2'],
  },
  {
    id: 'counter',
    categoria: 'regras',
    original: 'Counter',
    nome: { pt: 'Marcador', en: 'Counter' },
    definicao: {
      pt: 'Um marcador fica sobre uma permanente ou um jogador para registrar algo. Na mesa, costuma ser representado por um dado ou uma moeda. Ele continua lá até algo tirá-lo. Se a permanente sair do campo de batalha, os marcadores somem.',
      en: 'A counter sits on a permanent or a player to keep track of something, like a die or a coin. It stays until something removes it. If the permanent leaves the battlefield, its counters are gone.',
    },
    variacoes: [
      {
        original: '+1/+1 counter',
        nome: { pt: 'Marcador +1/+1', en: '+1/+1 counter' },
        detalhe: {
          pt: 'Cada um soma 1 ao poder e 1 à resistência, de forma permanente, diferente do dano ou de um bônus “até o final do turno”. Um +1/+1 e um −1/−1 na mesma permanente se anulam.',
          en: 'Each adds 1 to power and toughness for good, unlike damage or an “until end of turn” bonus. A +1/+1 and a −1/−1 counter on the same permanent cancel out.',
        },
      },
      {
        original: '-1/-1 counter',
        nome: { pt: 'Marcador −1/−1', en: '-1/-1 counter' },
        detalhe: {
          pt: 'Cada um tira 1 do poder e 1 da resistência, de forma permanente. Se a resistência chegar a zero, a criatura vai para o cemitério.',
          en: 'Each removes 1 from power and toughness for good. At zero toughness the creature goes to the graveyard.',
        },
      },
      {
        original: 'Energy counter',
        nome: { pt: 'Marcador de energia', en: 'Energy counter' },
        detalhe: {
          pt: 'Fica com o jogador, não com um card, e aparece como {E}. Você ganha energia com alguns cards, até terrenos, e gasta depois para pagar habilidades. Ela fica guardada de um turno para outro.',
          en: 'It goes on the player, not a card, shown as {E}. Some cards, even lands, give you energy, and you spend it later to pay for abilities. It carries over from turn to turn.',
        },
      },
      {
        original: 'Charge counter',
        nome: { pt: 'Marcador de carga', en: 'Charge counter' },
        detalhe: {
          pt: 'Marcador genérico que o card usa para contar algo. Exemplo: Mercado Negro ganha um marcador de carga toda vez que uma criatura morre e, no início da sua fase principal, gera um mana preto para cada um.',
          en: 'A generic counter a card uses to keep count. Example: Black Market gets a charge counter whenever a creature dies and, at the beginning of your main phase, adds one black mana for each.',
        },
      },
      {
        original: 'Poison counter',
        nome: { pt: 'Marcador de veneno', en: 'Poison counter' },
        detalhe: {
          pt: 'Fica com o jogador. Quem tiver dez ou mais marcadores de veneno perde o jogo. Vem de infectar e tóxico, por exemplo.',
          en: 'It goes on the player. A player with ten or more poison counters loses the game. It comes from infect and toxic, for example.',
        },
      },
      {
        original: 'Loyalty counter',
        nome: { pt: 'Marcador de lealdade', en: 'Loyalty counter' },
        detalhe: {
          pt: 'Fica nos planeswalkers e mostra quanta força eles ainda têm. As habilidades com “+” colocam lealdade e as com “−” tiram. Com zero, o planeswalker vai para o cemitério.',
          en: 'It goes on planeswalkers and shows how much strength they have left. “+” abilities add loyalty and “−” ones remove it. At zero, the planeswalker goes to the graveyard.',
        },
      },
    ],
    tags: ['contador', 'marcadores', 'counters', 'proliferar', 'proliferate'],
  },
  {
    id: 'damage',
    categoria: 'regras',
    original: 'Damage',
    nome: { pt: 'Dano', en: 'Damage' },
    definicao: {
      pt: 'Dano em um jogador tira pontos de vida: cada um começa com 20, ou 40 no Commander, e quem chega a zero perde. Dano em uma criatura fica marcado até o fim do turno: se for igual ou maior que a resistência, ela morre. Dano em um planeswalker tira lealdade.',
      en: 'Damage to a player removes life: each starts at 20, or 40 in Commander, and whoever hits zero loses. Damage to a creature stays marked until end of turn: if it’s equal to or greater than its toughness, it dies. Damage to a planeswalker removes loyalty.',
    },
    variacoes: [
      {
        original: 'Combat damage',
        nome: { pt: 'Dano de combate', en: 'Combat damage' },
        detalhe: {
          pt: 'O dano que as criaturas causam quando atacam e bloqueiam, igual ao poder delas.',
          en: 'The damage creatures deal when they attack and block, equal to their power.',
        },
      },
      {
        original: 'Commander damage',
        nome: { pt: 'Dano de comandante', en: 'Commander damage' },
        detalhe: {
          pt: 'No formato Commander, conta o dano de combate que cada comandante causou a você no jogo todo. Se um mesmo comandante causar 21 ou mais, você perde, mesmo ainda tendo vida.',
          en: 'In Commander, it tracks the combat damage each commander has dealt you over the whole game. If one commander deals you 21 or more, you lose, even with life left.',
        },
      },
      {
        original: 'Noncombat damage',
        nome: { pt: 'Dano que não é de combate', en: 'Noncombat damage' },
        detalhe: {
          pt: 'Dano causado por mágicas e habilidades, como “causa 3 pontos de dano”. Não conta como dano de comandante.',
          en: 'Damage from spells and abilities, like “deals 3 damage.” It doesn’t count as commander damage.',
        },
      },
    ],
    tags: ['vida', 'life', 'pontos de vida', 'combate', 'combat', 'comandante', 'commander', '20', '40', '21'],
  },
  {
    id: 'ability',
    categoria: 'regras',
    original: 'Ability',
    nome: { pt: 'Habilidade', en: 'Ability' },
    definicao: {
      pt: 'O texto de um card que diz o que ele faz. Existem três tipos principais.',
      en: 'The text on a card that says what it does. There are three main kinds.',
    },
    variacoes: [
      {
        original: 'Static ability',
        nome: { pt: 'Habilidade estática', en: 'Static ability' },
        detalhe: {
          pt: 'Funciona sozinha, sempre, enquanto o card estiver em jogo. Exemplo: “As outras criaturas que você controla recebem +1/+1.”',
          en: 'It just works, all the time, while the card is in play. Example: “Other creatures you control get +1/+1.”',
        },
      },
      {
        original: 'Activated ability',
        nome: { pt: 'Habilidade ativada', en: 'Activated ability' },
        detalhe: {
          pt: 'Você escolhe usar pagando um custo escrito antes dos dois-pontos. Exemplo: “{T}: Adicione {G}.”',
          en: 'You choose to use it by paying a cost written before a colon. Example: “{T}: Add {G}.”',
        },
      },
      {
        original: 'Triggered ability',
        nome: { pt: 'Habilidade desencadeada', en: 'Triggered ability' },
        detalhe: {
          pt: 'Acontece sozinha quando algo ocorre. Começa com “quando”, “toda vez que” ou “no início de”.',
          en: 'It happens on its own when something occurs. It starts with “when,” “whenever” or “at the beginning of.”',
        },
      },
    ],
    tags: ['texto', 'text', 'efeito', 'effect'],
  },
]

export function termosDaCarta(palavrasChave: string[]): Termo[] {
  const procuradas = palavrasChave.map((palavra) => palavra.toLowerCase())
  return GLOSSARIO.flatMap((termo) => {
    const variacoes = (termo.variacoes ?? []).filter((variacao) => procuradas.includes(variacao.original.toLowerCase()))
    if (variacoes.length > 0) {
      return variacoes.map((variacao) => ({ ...termo, id: `${termo.id}-${variacao.original}`, nome: variacao.nome }))
    }
    return procuradas.includes(termo.original.toLowerCase()) ? [termo] : []
  })
}
