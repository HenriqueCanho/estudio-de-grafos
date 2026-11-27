const aula04 = {
  id: '04', prova: 'P1', titulo: 'Grafos eulerianos', cor: 'orange', simbolo: '↺',
  resumo: 'Percorrer cada aresta uma vez, construir circuitos e planejar rotas de cobertura.',
  topicos: [
    {
      id: 'conectividade-euler', titulo: 'Trilhas, componentes e pontes', paginas: '3–15', pagina: 13,
      figura: 'aula-04/p13', legenda: 'O efeito de retirar a aresta x₁–x₄ (p. 13).',
      alt: 'Há uma componente com x₁, x₂, x₃ e x₄ e outra com x₅ e x₆. A única ligação de x₄ é com x₁.',
      pontos: [
        'Um percurso descreve uma sequência de arestas consecutivas. Numa trilha, cada aresta aparece no máximo uma vez. O mesmo vértice pode aparecer várias vezes. Se o percurso volta à origem, ele é fechado.',
        'Antes de contar graus, verifique se é possível alcançar todas as arestas a partir de uma mesma componente. Se há arestas em duas componentes distintas, uma única caminhada não cobre as duas.',
        'Uma ponte é uma aresta cuja retirada aumenta o número de componentes. Um vértice de corte tem efeito semelhante quando retirado junto com suas arestas. Em um digrafo, a conectividade forte exige caminhos de ida e volta respeitando as setas. Na conectividade fraca, examina-se o grafo subjacente.'
      ],
      exemplo: { titulo: 'O que muda ao retirar x₁–x₄?', pagina: 13, etapas: [
        ['Conte as componentes iniciais', 'O grupo de x₁ contém quatro vértices. A aresta x₅–x₆ forma uma segunda componente.', 'Antes: {x₁, x₂, x₃, x₄} e {x₅, x₆}'],
        ['Apague apenas a aresta indicada', 'x₄ fica isolado. O número de componentes sobe para três, o que identifica x₁–x₄ como ponte.', 'Depois: {x₁, x₂, x₃}, {x₄} e {x₅, x₆}']
      ] }
    },
    {
      id: 'graus-euler', titulo: 'Decidir se existe trilha ou circuito euleriano', paginas: '17–35', pagina: 32,
      figura: 'aula-04/p32', legenda: 'Contagem dos graus no problema das sete pontes de Königsberg (p. 32).',
      alt: 'As quatro regiões têm graus 5, 3, 3 e 3.',
      pontos: [
        'Em um grafo não orientado, uma trilha euleriana usa todas as arestas exatamente uma vez. Ela é um circuito euleriano quando termina onde começou. A aula chama de euleriano o grafo que admite esse circuito.',
        'Com todas as arestas na mesma componente, zero vértices de grau ímpar permite um circuito. Exatamente dois permitem uma trilha aberta, com início em um ímpar e fim no outro. Com mais de dois, nenhum dos percursos cobre todas as arestas uma única vez.',
        'A razão é a paridade: cada visita intermediária emparelha a aresta de chegada com a de saída. Conte cada aresta paralela separadamente e as duas pontas de cada laço.'
      ],
      exemplo: { titulo: 'Testar o passeio pelas sete pontes', pagina: 32, etapas: [
        ['Confira a soma dos graus', 'Cada ponte contribui uma extremidade em cada margem.', '5 + 3 + 3 + 3 = 14 = 2 × 7'],
        ['Conte quantas margens exigiriam ser extremidades', 'As quatro têm grau ímpar. Um passeio aberto só dispõe de início e fim, e um fechado emparelha todas as passagens.', '4 ímpares ⇒ impossível atravessar cada ponte exatamente uma vez']
      ] }
    },
    {
      id: 'trilha-aberta-euler', titulo: 'Encontrar o início e o fim de uma trilha aberta', paginas: '22–28', pagina: 24,
      figura: 'aula-04/p24', legenda: 'A casa pode ser desenhada em um único traço de a até e (p. 24).',
      alt: 'Casa com cinco vértices, quatro paredes, duas diagonais e um telhado. a e e têm grau 3.',
      pontos: [
        'Marque os vértices de grau ímpar antes de escolher a partida. Com dois ímpares, qualquer trilha euleriana precisa começar em um e terminar no outro.',
        'Ao testar uma sequência, riscar cada aresta usada evita confundir uma segunda visita a um vértice com uma segunda passagem pela mesma aresta. Num desenho, um cruzamento sem vértice marcado não cria uma nova ligação.'
      ],
      exemplo: { titulo: 'Percorrer as oito arestas da casa', pagina: 24, etapas: [
        ['Localize os extremos', 'O telhado toca duas arestas em c. Os vértices b e d têm grau 4, e os cantos inferiores a e e têm grau 3.', 'Ímpares = {a, e}'],
        ['Acompanhe o traço', 'Cada par consecutivo corresponde a uma das oito arestas do desenho. Inverter toda a sequência também funciona.', 'a → b → d → c → b → e → d → a → e']
      ] }
    },
    {
      id: 'hierholzer', titulo: 'Construir um circuito com Hierholzer', paginas: '33–72', pagina: 70,
      figura: 'aula-04/p70', legenda: 'Quatro ciclos parciais são unidos em um circuito de 19 arestas (p. 70).',
      alt: 'Grafo de 12 vértices. Os ciclos parciais do exemplo compartilham os vértices 2, 5 e 7.',
      pontos: [
        'Depois de verificar conexidade e graus pares, comece em qualquer vértice com arestas. Siga arestas ainda livres até fechar uma trilha na partida.',
        'Se sobrarem arestas, escolha no circuito um vértice com saída livre. Forme outro circuito usando apenas arestas livres e encaixe-o na visita a esse vértice. Repita até esgotar as arestas.',
        'Para uma trilha aberta com dois ímpares, uma opção é acrescentar uma aresta temporária entre eles. Construa o circuito e abra-o no lugar da aresta temporária.'
      ],
      exemplo: { titulo: 'Encaixar os ciclos do slide', pagina: 70, etapas: [
        ['Faça o desvio e volte ao ponto de encaixe', 'O primeiro ciclo passa por 2. Antes de seguir de 2 para 5, encaixe 2–6–7–4–3–2. Em 7 também cabe 7–8–12–7.', 'Trecho inicial: 1–2–6–7–8–12–7–4–3–2'],
        ['Inclua o ciclo que parte de 5', 'Encaixe 5–6–10–5 e retome o restante do primeiro ciclo. As quatro partes usam conjuntos disjuntos de arestas.', '1–2–6–7–8–12–7–4–3–2–5–6–10–5–9–10–11–6–3–1']
      ] }
    },
    {
      id: 'carteiro-chines', titulo: 'Problema do carteiro chinês', paginas: '73–80', pagina: 80,
      figura: 'aula-04/p80', legenda: 'Três maneiras de emparelhar os quatro vértices ímpares (p. 80).',
      alt: 'As linhas vermelhas indicam os trechos que seriam percorridos outra vez em cada emparelhamento.',
      pontos: [
        'O carteiro precisa percorrer todas as ruas e retornar à origem com o menor custo total. Em uma rede não orientada, conexa e de custos não negativos, o custo de percorrer cada aresta uma vez é o ponto de partida.',
        'Quando houver vértices ímpares, calcule as menores distâncias entre eles. Escolha pares que cubram todos os ímpares e minimizem a soma dessas distâncias. Duplique os trechos dos caminhos escolhidos.',
        'Os extremos de cada caminho duplicado mudam de paridade e os vértices internos recebem duas incidências por passagem. A rede aumentada passa a admitir um circuito de Hierholzer.'
      ],
      exemplo: { titulo: 'Comparar os três emparelhamentos com custo unitário', pagina: 80, etapas: [
        ['Some as distâncias dentro dos pares', 'AB e CD têm ligação direta, assim como AD e BC. Na opção AC e BD, AC é direto e BD precisa de dois trechos.', 'AB + CD = 2 · AC + BD = 3 · AD + BC = 2'],
        ['Escolha o menor acréscimo', 'O desenho tem sete arestas originais, incluindo as paralelas. Com uma unidade por travessia, basta repetir dois trechos.', 'Custo mínimo do percurso fechado = 7 + 2 = 9']
      ] }
    }
  ]
};
