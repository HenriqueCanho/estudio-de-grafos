const questoes02 = [
  {
    numero: 1, titulo: 'Construir uma árvore de busca em largura', paginas: [1], topico: 'busca-largura',
    enunciado: 'Escolha a origem, execute a busca em largura, desenhe a árvore gerada e indique o menor número de arestas até cada vértice.',
    pista: 'Ao descobrir um vizinho, anote quem o descobriu e em qual camada ele entra.',
    conferencia: [
      'Uma execução parte de A e examina os vizinhos em ordem alfabética. A primeira camada é B, F e G. A partir de B entram C e E. C descobre D.',
      'A ordem é A, B, F, G, C, E, D. A árvore contém AB, AF, AG, BC, BE e CD.',
      'Distâncias desde A: A = 0, B = F = G = 1, C = E = 2 e D = 3. Outra ordem dos vizinhos pode mudar o pai de um vértice, preservando essas distâncias.'
    ],
    checagens: [{rotulo: 'Distância em arestas de A a D', tipo: 'numero', respostas: ['3'], dica: 'Identifique a primeira camada em que D aparece.'}]
  },
  {
    numero: 2, titulo: 'Distinguir número de arestas e custo', paginas: [1], topico: 'busca-largura',
    enunciado: 'Explique por que a busca em largura pode falhar ao procurar o menor custo em um grafo ponderado.',
    pista: 'Compare o que determina a posição na fila com o que determina o custo de um caminho.',
    conferencia: ['A BFS visita os vértices por número de arestas desde a origem. Um trajeto de uma aresta pode ter peso maior que a soma de duas outras.', 'Se todas as arestas tiverem o mesmo peso positivo, minimizar o número de arestas também minimiza o custo.']
  },
  {
    numero: 3, titulo: 'Comparar dois caminhos ponderados', paginas: [1], topico: 'busca-largura',
    enunciado: 'Crie dois exemplos de grafos ponderados, um em que a BFS encontre um caminho de custo mínimo e outro em que o caminho escolhido custe mais.',
    pista: 'Use um triângulo A, B, C nos dois casos. Altere somente o peso da ligação direta de A até C.',
    conferencia: ['Com AB = BC = AC = 1, a BFS iniciada em A descobre C pela aresta direta de custo 1. Passar por B custa 2.', 'Com AB = BC = 1 e AC = 5, a BFS ainda descobre C diretamente. O caminho de custo mínimo é A–B–C, com custo 2.']
  },
  {
    numero: 4, titulo: 'Encontrar o caminho de A até D com Dijkstra', paginas: [1], topico: 'dijkstra',
    enunciado: 'Aplique Dijkstra ao grafo ponderado da figura, com origem A e destino D. Registre os custos e reconstrua a rota.',
    pista: 'Comece com os rótulos de G, F e B. Quando F for escolhido, teste o custo de chegar a E por ele.',
    conferencia: ['De A, os primeiros custos são G = 1, F = 4 e B = 10. Passar por G não melhora F. Por F, E recebe 4 + 5 = 9.', 'Ao fechar E, D recebe 9 + 3 = 12. Por B, chegar a C custa 18 e não melhora a chegada a D.', 'Seguindo os predecessores de D até A, a rota é A → F → E → D, com custo 12.'],
    checagens: [{rotulo: 'Custo mínimo de A até D', tipo: 'numero', respostas: ['12'], dica: 'Some os pesos dos três trechos da rota por F e E.'}]
  },
  {
    numero: 5, titulo: 'Examinar o efeito de um peso negativo', paginas: [2], topico: 'dijkstra',
    enunciado: 'Dijkstra garante o caminho mínimo em um grafo com arestas de peso negativo? Justifique.',
    pista: 'Tente montar um caso em que um vértice já fechado possa ser alcançado por um custo menor.',
    conferencia: ['Considere os arcos S → A de peso 2, S → B de peso 5 e B → A de peso −4. A é escolhido com estimativa 2 antes de B.', 'A rota S → B → A custa 1. O algoritmo que torna definitivo o custo de A ao fechá-lo perde essa melhora. Uma aresta negativa invalida a garantia mesmo sem ciclo negativo.']
  },
  {
    numero: 6, titulo: 'Calcular a matriz de distâncias com Floyd', paginas: [2], topico: 'floyd-warshall',
    enunciado: 'Aplique Floyd–Warshall ao digrafo de três vértices. Considere os sentidos das setas e o laço em 1.',
    pista: 'Ir de 1 a ele mesmo sem sair do lugar custa zero. Depois teste se passar por 3 melhora o custo de 1 a 2.',
    conferencia: ['Na ordem 1, 2 e 3, a matriz inicial tem linhas (0, 8, 5), (3, 0, ∞) e (∞, 2, 0). O laço de peso 2 não supera o caminho vazio de custo 0.', 'Usando 1, a rota 2 → 1 → 3 passa a custar 8. Usando 2, a rota 3 → 2 → 1 custa 5. Usando 3, a rota 1 → 3 → 2 custa 7.', 'A matriz final tem linhas (0, 7, 5), (3, 0, 8) e (5, 2, 0).'],
    checagens: [{rotulo: 'Custo mínimo de 1 até 2', tipo: 'numero', respostas: ['7'], dica: 'Compare o arco direto com a rota 1 → 3 → 2.'}]
  },
  {
    numero: 7, titulo: 'Executar BFS, DFS e Dijkstra no mesmo grafo', paginas: [2], topico: 'busca-profundidade',
    enunciado: 'Execute as buscas em largura e profundidade e aplique Dijkstra ao grafo numérico da figura.',
    pista: 'Fixe uma origem e uma ordem de vizinhos para comparar as buscas. Na etapa de Dijkstra, passe a somar os pesos.',
    conferencia: ['Uma execução parte de 1 e examina vizinhos em ordem numérica crescente. Na BFS, a ordem é 1, 2, 4, 3, 5, 7, 6. As camadas são {1}, {2, 4}, {3, 5, 7} e {6}.', 'Na DFS recursiva com a mesma convenção, a ordem de descoberta é 1, 2, 3, 5, 4, 7, 6.', 'Dijkstra dá os custos (0, 1, 3, 4, 5, 9, 8) na ordem dos vértices de 1 a 7. Uma árvore de caminhos mínimos usa 1–2, 2–3, 1–4, 2–5, 3–6 e 4–7.'],
    checagens: [{rotulo: 'Custo mínimo de 1 até 6', tipo: 'numero', respostas: ['9'], dica: 'Compare a rota 1–2–3–6 com as que chegam por 5 ou 7.'}]
  },
  {
    numero: 8, titulo: 'Caminhos mínimos nos três grafos', rotulo: 'Floyd–Warshall · Questão 1', fonteLista: '02-floyd', paginas: [1], topico: 'floyd-warshall',
    enunciado: 'Na lista complementar, determine um caminho mínimo entre cada par de vértices dos grafos 1, 2 e 3.',
    pista: 'O grafo 1 tem ligações nos dois sentidos. Nos grafos 2 e 3, leia as pontas das setas antes de montar a matriz inicial.',
    conferencia: ['Para cada grafo, monte a matriz de custos e libere um intermediário por rodada. Registre o primeiro passo sempre que uma rota melhorar.', 'Na conferência abaixo, cada linha reúne os caminhos que partem da mesma origem. O valor entre parênteses é o custo. Para cada vértice, o caminho até ele mesmo tem custo zero.'],
    checagens: [{rotulo: 'Grafo 3 · custo mínimo de S até T', tipo: 'numero', respostas: ['24'], dica: 'Compare os trajetos que chegam a T por 3 e por 4.'}],
    resultados: [
      { titulo: 'Grafo 1', linhas: [
        ['A', 'A → C → B (4), A → C (1), A → D (2).'],
        ['B', 'B → C → A (4), B → C (3), B → C → A → D (6).'],
        ['C', 'C → A (1), C → B (3), C → A → D (3).'],
        ['D', 'D → A (2), D → A → C → B (6), D → A → C (3).'],
      ] },
      { titulo: 'Grafo 2', linhas: [
        ['1', '1 → 4 → 2 (4), 1 → 4 → 3 (4), 1 → 4 (3). Sem caminho até 5.'],
        ['2', '2 → 1 (3), 2 → 1 → 4 → 3 (7), 2 → 1 → 4 (6). Sem caminho até 5.'],
        ['3', '3 → 4 → 2 → 1 (6), 3 → 4 → 2 (3), 3 → 4 (2). Sem caminho até 5.'],
        ['4', '4 → 2 → 1 (4), 4 → 2 (1), 4 → 3 (1). Sem caminho até 5.'],
        ['5', '5 → 4 → 2 → 1 (6), 5 → 4 → 2 (3), 5 → 4 → 3 (3), 5 → 4 (2).'],
      ] },
      { titulo: 'Grafo 3', linhas: [
        ['S', 'S → 1 (10), S → 2 (10), S → 1 → 3 (14), S → 1 → 4 (18), S → 1 → 3 → T (24).'],
        ['1', '1 → 2 (2), 1 → 3 (4), 1 → 4 (8), 1 → 3 → T (14). Sem caminho até S.'],
        ['2', '2 → 4 → 3 (15), 2 → 4 (9), 2 → 4 → T (19). Sem caminho até S, 1.'],
        ['3', '3 → T (10). Sem caminho até S, 1, 2, 4.'],
        ['4', '4 → 3 (6), 4 → T (10). Sem caminho até S, 1, 2.'],
        ['T', 'Sem caminho até S, 1, 2, 3, 4.'],
      ] },
    ]
  }
];
