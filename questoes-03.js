const questoes03 = [
  {
    numero: 1, titulo: 'Comparar os projetos de iluminação do bairro', paginas: [1], topico: 'arvore-geradora-minima',
    enunciado: 'Cada associação quer iluminar suas próprias ruas. O cabo custa R$ 500 por metro. Calcule quanto custariam as duas redes separadas e quanto custa o projeto conjunto.',
    pista: 'Faça três árvores. Use só as linhas tracejadas para a primeira associação, só as contínuas para a segunda e todas as ruas para o acordo.',
    conferencia: [
      'Nas ruas tracejadas, Kruskal aceita trechos de 28, 30, 31, 32, 32, 34, 45 e 48 metros. São 280 m, a R$ 140.000.',
      'Nas ruas contínuas, os comprimentos aceitos são 18, 21, 22, 24, 25, 30, 35, 36, 40 e 42 metros. São 293 m, a R$ 146.500. Os projetos separados custariam R$ 286.500.',
      'Com todas as ruas disponíveis, a árvore tem 14 arestas para 15 esquinas. Os comprimentos escolhidos são 18, 21, 22, 24, 25, 28, 30, 30, 31, 32, 34, 35, 40 e 42 metros.',
      'A rede conjunta usa 412 m. Seu custo é 412 × R$ 500 = R$ 206.000. A economia é de 161 m de cabo, ou R$ 80.500.'
    ],
    desenho: 'Rede conjunta de 412 m. As letras identificam as esquinas pela posição no desenho original e os pesos estão em metros.',
    checagens: [
      { rotulo: 'Custo dos projetos separados, em reais', tipo: 'numero', respostas: ['286500'], dica: 'Some os comprimentos das duas árvores separadas e multiplique por 500.' },
      { rotulo: 'Custo do projeto conjunto, em reais', tipo: 'numero', respostas: ['206000'], dica: 'Use o comprimento da árvore construída com os dois tipos de rua.' }
    ]
  },
  {
    numero: 2, titulo: 'Abastecer a cidade C e completar a rede elétrica', paginas: [1], topico: 'arvore-geradora-minima',
    enunciado: 'Determine a forma mais econômica de ligar a hidrelétrica H à cidade C primeiro. Compare o menor custo de completar a rede com esses trechos já construídos ao custo de uma AGM sem essa exigência.',
    observacao: 'Este é o item 20 no recorte original. Para descrever os trechos intermediários, usamos H, A, B, D, E na fileira superior e P, Q, R, S, T, U na inferior, da esquerda para a direita. C é a ponta direita. Todos os valores estão em milhões de reais.',
    pista: 'Primeiro minimize a rota entre H e C. Depois conserve os trechos dessa rota e use Kruskal nas demais arestas. Faça uma terceira conta deixando Kruskal escolher a rede do zero.',
    conferencia: [
      'O caminho mínimo é H–Q–R–S–T–U–C. Seu custo é 3,2 + 2,2 + 1,5 + 1,0 + 1,0 + 1,0 = 9,9. Por exemplo, chegar a Q por P custaria 2,1 + 2,3 = 4,4.',
      'Para completar o projeto que começou por C, acrescente B–D (2,0), H–P (2,1), D–E (2,3), D–S (2,5) e H–A (2,7). O custo total chega a 21,5.',
      'Com liberdade para planejar toda a rede, a AGM desenhada abaixo usa P–Q (2,3) no lugar de H–Q (3,2). Ela atende às mesmas localidades por 20,6. A exigência aumenta a despesa em 0,9 milhão de reais.'
    ],
    desenho: 'Uma rede de custo mínimo sem prioridade para C. Os pesos estão em milhões de reais.',
    checagens: [
      { rotulo: 'Menor custo inicial de H até C, em milhões', tipo: 'numero', respostas: ['9.9'], dica: 'Some os seis trechos da rota da hidrelétrica até C.' },
      { rotulo: 'Acréscimo no custo da rede completa, em milhões', tipo: 'numero', respostas: ['0.9'], dica: 'Compare a melhor extensão da rota inicial com a AGM sem essa restrição.' }
    ]
  },
  {
    numero: 3, titulo: 'Construir a AGM do mapa brasileiro', paginas: [2], topico: 'prim',
    enunciado: 'Calcule a árvore geradora mínima do mapa com Prim e Kruskal. Mostre os passos, desenhe a árvore e encontre a soma dos pesos.',
    observacao: 'Considere os 11 pontos ligados por arestas com peso. Os demais pontos aparecem no mapa de fundo. Na resolução, BV representa Boa Vista e GO representa Goiás.',
    pista: 'Em Prim, experimente começar pelo Acre. Para Kruskal, ordene as ligações e observe o triângulo MT–GO–TO quando chegar aos pesos 1.500.',
    conferencia: [
      'Prim desde AC, na ordem de inclusão: AC–AM (1.400), AM–RO (1.500), RO–MT (2.100), MT–GO (1.100), MT–TO (1.500), TO–MA (1.700), GO–MS (1.800), MA–PA (2.400), PA–AP (2.200) e AM–BV (4.000).',
      'Kruskal, na ordem das arestas aceitas: MT–GO, AC–AM, AM–RO, MT–TO, TO–MA, GO–MS, RO–MT, PA–AP, MA–PA e AM–BV. Com MT–GO e MT–TO já aceitas, GO–TO fecharia um ciclo.',
      'As dez arestas ligam os onze pontos. A soma é 1.100 + 1.400 + 1.500 + 1.500 + 1.700 + 1.800 + 2.100 + 2.200 + 2.400 + 4.000 = 19.700.'
    ],
    desenho: 'Uma AGM do mapa, com as dez ligações escolhidas e seus pesos.',
    checagens: [{ rotulo: 'Soma dos pesos da árvore', tipo: 'numero', respostas: ['19700'], dica: 'Some uma vez cada uma das dez arestas.' }]
  },
  {
    numero: 4, titulo: 'Grafo de 1 a 7 com empate de peso 4', paginas: [3], topico: 'kruskal',
    enunciado: 'Encontre a AGM do primeiro grafo da página 3 usando Prim e Kruskal. Indique as arestas escolhidas e o custo total.',
    pista: 'Em Kruskal, as duas arestas de peso 3 ligam pares diferentes. Ao chegar às de peso 4, confira as componentes antes de aceitar cada aresta.',
    conferencia: [
      'Kruskal aceita 1–2 (1), 2–3 (2), 4–5 (3) e 6–7 (3). Entre as arestas de peso 4, escolha 1–4 e 4–7. A aresta 2–5 já fecharia um ciclo depois de 1–4.',
      'Prim desde 1 pode escolher 1–2, 2–3, 1–4, 4–5, 4–7 e 7–6. A ligação 4–5, de peso 3, passa a ser candidata assim que 4 entra na árvore.',
      'São seis arestas para sete vértices. A soma dos pesos é 1 + 2 + 3 + 3 + 4 + 4 = 17. Substituir 1–4 por 2–5 gera outra AGM de mesmo custo.'
    ],
    desenho: 'Uma AGM de custo 17, com 1–4 como desempate.',
    checagens: [{ rotulo: 'Custo mínimo', tipo: 'numero', respostas: ['17'], dica: 'A árvore precisa de seis arestas, incluindo duas de peso 4.' }]
  },
  {
    numero: 5, titulo: 'Grafo de 0 a 6 com vértice central 4', paginas: [3], topico: 'prim',
    enunciado: 'Encontre a AGM do segundo grafo da página 3 usando Prim e Kruskal. Justifique como o vértice 1 entra na árvore.',
    pista: 'Compare as três ligações incidentes no vértice 1. Para acompanhar Prim, comece pelo vértice 0.',
    conferencia: [
      'Prim desde 0 aceita 0–2 (5), 2–4 (3), 4–3 (2), 4–5 (12), 5–6 (4) e 2–1 (16). O vértice 1 entra pela ligação de peso 16, a mais barata das três incidentes.',
      'Kruskal aceita 3–4 (2), 2–4 (3), 5–6 (4), 0–2 (5), 4–5 (12) e 2–1 (16). Ao examinar 0–3, de peso 8, já existe o percurso 0–2–4–3.',
      'Os dois métodos dão a soma 2 + 3 + 4 + 5 + 12 + 16 = 42.'
    ],
    desenho: 'As seis arestas da AGM de custo 42.',
    checagens: [{ rotulo: 'Custo mínimo', tipo: 'numero', respostas: ['42'], dica: 'Inclua a aresta de peso 16 que conecta o vértice 1.' }]
  },
  {
    numero: 6, titulo: 'Grafo de A a H com oito vértices', paginas: [3], topico: 'kruskal',
    enunciado: 'Encontre a AGM do terceiro grafo da página 3 usando Prim e Kruskal. Compare a ordem de escolha dos dois algoritmos.',
    pista: 'Depois de examinar os pesos de 1 a 6 em Kruskal, veja se a aresta de peso 7 liga componentes distintas.',
    conferencia: [
      'Kruskal aceita A–B (1), D–G (2), E–F (3), B–C (4), D–H (5) e B–E (6). A–C (7) fecha o triângulo A–B–C e é descartada. C–H (8) une as duas componentes restantes.',
      'Prim desde A pode seguir A–B, B–C, B–E, E–F, C–H, H–D e D–G. A aresta D–G só passa a cruzar o corte da árvore quando D entra.',
      'São sete arestas e o custo total é 1 + 2 + 3 + 4 + 5 + 6 + 8 = 29.'
    ],
    desenho: 'As sete arestas que conectam A a H e os demais vértices pelo menor custo total.',
    checagens: [{ rotulo: 'Custo mínimo', tipo: 'numero', respostas: ['29'], dica: 'O peso 7 é descartado e o peso 8 conecta as duas componentes finais.' }]
  }
];
