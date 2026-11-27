const aula02 = {
  id: '02', prova: 'P1', titulo: 'Busca e caminhos mínimos', cor: 'indigo', simbolo: '↗',
  resumo: 'Buscas em largura e profundidade, Dijkstra e Floyd–Warshall.',
  topicos: [
    {
      id: 'busca-largura', titulo: 'Busca em largura (BFS)', paginas: '3–51', pagina: 50,
      figura: 'aula-02/p50', legenda: 'Fila vazia ao término da busca iniciada em A (p. 50).',
      alt: 'Nove vértices, de A até I. A liga-se a B, D e E. O slide mostra a ordem de processamento.',
      pontos: [
        'Escolha a origem e marque-a ao colocá-la na fila. Retire sempre o primeiro vértice e acrescente ao fim da fila cada vizinho ainda não descoberto.',
        'Ao descobrir um vizinho, guarde o vértice que o descobriu como pai. A distância do vizinho é a distância do pai mais uma aresta. Os pais formam a árvore de busca.',
        'A fila esgota uma camada antes de expandir a seguinte. Assim, a primeira descoberta dá o menor número de arestas desde a origem. Vértices inalcançáveis ficam fora da árvore.'
      ],
      exemplo: { titulo: 'Construir as camadas a partir de A', pagina: 50, etapas: [
        ['Expanda a origem', 'B, D e E são vizinhos de A. Todos podem ser alcançados com uma aresta.', 'Camada 0 = {A} · Camada 1 = {B, D, E}'],
        ['Acompanhe as descobertas seguintes', 'B descobre C e D descobre G. Depois C descobre F e G descobre H. I entra por último.', 'Camada 2 = {C, G} · Camada 3 = {F, H} · Camada 4 = {I}']
      ] }
    },
    {
      id: 'busca-profundidade', titulo: 'Busca em profundidade (DFS)', paginas: '52–88', pagina: 87,
      figura: 'aula-02/p87', legenda: 'Ordem obtida na execução com pilha dos slides (p. 87).',
      alt: 'O mesmo grafo de nove vértices com a pilha vazia e a sequência final da busca.',
      pontos: [
        'Avance por um vizinho ainda não visitado. Quando o vértice atual não oferecer outra saída, retorne ao ponto mais recente que ainda tenha vizinhos para explorar.',
        'Uma chamada recursiva ou uma pilha registra onde continuar. A ordem dos vizinhos e o momento em que são empilhados influenciam a sequência. Declare a convenção usada no exercício.',
        'A DFS identifica os vértices alcançáveis. A primeira rota encontrada pode ser mais longa do que outra rota até o mesmo destino.'
      ],
      exemplo: { titulo: 'Comparar a exploração do mesmo grafo', pagina: 87, etapas: [
        ['Siga o ramo iniciado em B', 'O exemplo processa C logo depois de B, embora D e E já estejam perto da origem.', 'Início da sequência: A, B, C, F'],
        ['Leia o registro até a pilha esvaziar', 'A sequência lista vértices processados. Entre dois deles pode ter ocorrido um retorno pela pilha.', 'Sequência do slide: A, B, C, F, H, G, I, D, E']
      ] }
    },
    {
      id: 'dijkstra', titulo: 'Dijkstra a partir de uma origem', paginas: '89–98', pagina: 94,
      figura: 'aula-02/p94', legenda: 'O caminho por 1 melhora a estimativa de distância até 2 (p. 94).',
      alt: 'De x até 2 a ligação direta custa 6. O percurso por 1 tem pesos 2 e 1.',
      pontos: [
        'Use Dijkstra quando os pesos forem não negativos. Comece com distância zero na origem e infinito nos demais vértices.',
        'Escolha o vértice aberto u de menor estimativa finita. Para cada arco de u até v, compare a estimativa de v com a de u mais o peso do arco. Se melhorar, atualize o custo e o predecessor de v.',
        'Quando o destino for escolhido como mínimo, seu custo será definitivo. Siga os predecessores de trás para a frente para recuperar o caminho. Se só restarem estimativas infinitas, esses vértices são inalcançáveis.'
      ],
      exemplo: { titulo: 'Trocar a ligação direta por um caminho mais barato', pagina: 94, etapas: [
        ['Compare as saídas de x', 'O vértice 1 tem a menor estimativa inicial e é escolhido antes do vértice 2.', 'd(1) = 2 e d(2) = 6'],
        ['Atualize o custo de 2', 'A aresta de 1 até 2 pesa 1. Registre 1 como predecessor de 2.', 'x → 1 → 2 custa 2 + 1 = 3']
      ] }
    },
    {
      id: 'floyd-warshall', titulo: 'Floyd–Warshall entre todos os pares', paginas: '99–110', pagina: 104,
      figura: 'aula-02/p104', legenda: 'Segunda rodada da matriz de distâncias, com v₂ como intermediário (p. 104).',
      alt: 'A matriz D₂ mostra custo 8 de v₁ a v₃ e custo 4 de v₄ a v₃.',
      pontos: [
        'Monte a matriz inicial com zero na diagonal, o custo de cada ligação direta e infinito para os demais pares. Respeite a direção de cada arco.',
        'Use cada vértice k como intermediário em uma rodada. Para cada origem i e destino j, conserve o menor entre o custo já conhecido e o custo de ir de i a k e depois de k a j.',
        'Para recuperar as rotas, guarde o primeiro passo de cada caminho. Quando a passagem por k melhorar um par, copie o primeiro passo de i em direção a k. Ao final, infinito indica que o par é inalcançável.'
      ],
      exemplo: { titulo: 'Usar v₂ para chegar a v₃', pagina: 104, etapas: [
        ['Parta de v₁', 'Ainda não havia rota registrada de v₁ a v₃. A passagem por v₂ combina duas ligações conhecidas.', 'D₂[1,3] = mín(∞, 5 + 3) = 8'],
        ['Repita a comparação para v₄', 'Chegar de v₄ até v₂ custa 1. O trecho de v₂ até v₃ custa 3.', 'D₂[4,3] = mín(∞, 1 + 3) = 4']
      ] }
    },
    {
      id: 'localizacao', titulo: 'Escolher onde instalar um serviço', paginas: '111–117', pagina: 115,
      figura: 'aula-02/p115', legenda: 'Escolha do ponto de emergência pelo menor afastamento (p. 115).',
      alt: 'O slide identifica o vértice 9, de afastamento 39, como local do serviço de emergência.',
      pontos: [
        'Depois de calcular as distâncias mínimas, leia uma linha por local candidato. Para um serviço de emergência, procure a maior distância de cada linha e escolha o menor desses máximos.',
        'Para um centro de distribuição com uma entrega de igual importância por destino, some as distâncias de cada linha. Escolha o menor total. Os dois critérios podem indicar locais diferentes.'
      ],
      exemplo: { titulo: 'Interpretar a linha do vértice 9', pagina: 115, paginas: '115–117', etapas: [
        ['Compare o pior atendimento', 'O destino mais distante do vértice 9 está a 39 unidades. Esse é o menor afastamento entre os candidatos.', 'Emergência: menor máximo = 39'],
        ['Compare a distribuição', 'Nos slides 116 e 117, muda a pergunta. O vértice 9 também apresenta a menor soma das distâncias neste exemplo.', 'Distribuição: menor soma = 219']
      ] }
    }
  ]
};
