const aula03 = {
  id: '03', prova: 'P1', titulo: 'Árvore geradora mínima', cor: 'teal', simbolo: '⑂',
  resumo: 'Conectar uma rede pelo menor custo com cortes, Kruskal e Prim.',
  topicos: [
    {
      id: 'arvore-geradora-minima', titulo: 'Quanto custa conectar a rede inteira?', paginas: '3–15', pagina: 7,
      figura: 'aula-03/p7', legenda: 'Grafo ponderado e uma árvore geradora mínima (p. 7).',
      alt: 'Seis vértices de A a F. A árvore à direita conserva cinco arestas de pesos 1, 2, 2, 3 e 4.',
      pontos: [
        'Modele cada localidade como um vértice e cada ligação disponível como uma aresta com custo. Uma árvore geradora conecta todos os vértices de um grafo não orientado e conexo, sem formar ciclos.',
        'Toda árvore com n vértices tem n − 1 arestas. Para obter uma árvore geradora mínima (AGM), compare as somas dos pesos. Empates podem produzir árvores diferentes com o mesmo custo mínimo.',
        'Na questão da hidrelétrica, abastecer uma cidade primeiro pede o caminho mais barato até ela. Planejar toda a rede pede a árvore de menor custo total. Resolva as duas perguntas separadamente antes de comparar os projetos.'
      ],
      exemplo: { titulo: 'Ler a rede de seis vértices do slide', pagina: 7, etapas: [
        ['Confira quais localidades ficaram ligadas', 'A, B e D se ligam a C. D liga a rede a F, e F chega a E. As cinco ligações alcançam os seis vértices.', 'AC, BC, CD, DF, FE'],
        ['Some cada trecho uma vez', 'No desenho original, CF e DF custam 4. Trocar DF por CF mantém E e F ligados ao restante pelo mesmo custo.', '1 + 2 + 2 + 4 + 3 = 12']
      ] }
    },
    {
      id: 'cortes-agm', titulo: 'Cortes e arestas seguras', paginas: '16–30', pagina: 24,
      figura: 'aula-03/p24', legenda: 'Uma aresta leve cruza o corte entre S e V − S (p. 24).',
      alt: 'Os vértices a, b, d e e estão de um lado do corte. A aresta d–c cruza para o outro lado e pesa 7.',
      pontos: [
        'Divida os vértices em dois conjuntos não vazios. Uma aresta cruza esse corte quando tem uma ponta de cada lado.',
        'O corte respeita as escolhas anteriores quando nenhuma aresta já escolhida o cruza. Se essas escolhas pertencem a alguma AGM, uma aresta de menor peso entre as que cruzam esse corte é segura.',
        'Para entender a regra, acrescente essa aresta a uma AGM que ainda não a usa. O ciclo criado volta a cruzar o corte por outra aresta. Troque essa outra pela escolhida: a rede continua conectada e o custo não aumenta.'
      ],
      exemplo: { titulo: 'Verificar a escolha d–c', pagina: 24, etapas: [
        ['Separe os lados', 'No desenho, a, b, d e e estão em S. Tanto d–c quanto a–h atravessam a divisão.', 'd ∈ S e c ∈ V − S'],
        ['Compare apenas quem atravessa', 'd–c pesa 7. Entre as alternativas estão a–h e b–c, ambas de peso 8. A aresta g–h, embora pese 1, tem as duas pontas do outro lado.', 'Menor peso no corte = 7']
      ] }
    },
    {
      id: 'kruskal', titulo: 'Kruskal: unir componentes sem fechar ciclos', paginas: '29–70', pagina: 69,
      figura: 'aula-03/p69', legenda: 'Árvore obtida ao percorrer a lista de arestas por peso (p. 69).',
      alt: 'Árvore de nove vértices com oito arestas selecionadas. As arestas descartadas aparecem riscadas na lista.',
      pontos: [
        'Comece com uma componente por vértice. Ordene todas as arestas por peso crescente.',
        'Para cada aresta, verifique se suas pontas já estão conectadas pelas escolhas anteriores. Se estiverem em componentes diferentes, aceite a aresta e una as duas componentes. Se estiverem na mesma, ela fecharia um ciclo.',
        'Em um grafo conexo, pare ao aceitar n − 1 arestas. A ordem entre pesos iguais pode variar. Confira a conectividade e o custo para comparar duas respostas.'
      ],
      exemplo: { titulo: 'Por que Kruskal descarta g–i?', pagina: 69, paginas: '38–69', etapas: [
        ['Aceite as primeiras ligações', 'A sequência do slide começa com g–h, c–i, f–g, a–b e c–f. Nesse ponto, g e i já estão conectados por g–f–c–i.', 'Pesos aceitos: 1, 2, 2, 4 e 4'],
        ['Descarte o ciclo e termine a rede', 'Pule g–i, de peso 6. Acrescente c–d, a–h e d–e para completar as oito arestas do exemplo.', '1 + 2 + 2 + 4 + 4 + 7 + 8 + 9 = 37']
      ] }
    },
    {
      id: 'prim', titulo: 'Prim: expandir a partir de um vértice', paginas: '71–90', pagina: 89,
      figura: 'aula-03/p89', legenda: 'Rede telefônica do parque com extensão total de 14 milhas (p. 89).',
      alt: 'A rede liga O a A, A a B, B a C e E, E a D e D a T.',
      pontos: [
        'Escolha um vértice inicial. A cada passo, considere todas as arestas com uma ponta na árvore atual e outra em um vértice ainda de fora.',
        'Escolha uma dessas arestas de menor peso e inclua sua ponta externa. Compare as saídas da árvore inteira, inclusive as que partem de vértices visitados em passos anteriores.',
        'Prim mantém uma árvore conectada a cada passo. Kruskal pode manter várias componentes até a última união. Em um mesmo grafo conexo, os dois chegam ao mesmo custo mínimo.'
      ],
      exemplo: { titulo: 'Estender a linha telefônica a partir de O', pagina: 89, paginas: '81–89', etapas: [
        ['Conecte os primeiros postos', 'O–A custa 2. Depois A–B custa 2, e B–C custa 1. Com C dentro, a melhor saída restante passa por B.', 'O–A, A–B, B–C → subtotal 5'],
        ['Traga os três postos restantes', 'B–E custa 3. A partir de E entra D por 1. D–T completa a rede por 5.', '5 + 3 + 1 + 5 = 14 milhas']
      ] }
    }
  ]
};
