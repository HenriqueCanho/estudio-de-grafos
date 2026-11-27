const questoes01 = [
  {
    numero: 1, titulo: 'Ler o grafo de sete vértices', paginas: [1], topico: 'ordem-graus',
    enunciado: 'Use o desenho para responder aos itens (a) a (p) sobre ordem, graus, cadeias, ciclos, conexidade, vértices de corte e pontes.',
    pista: 'Monte uma linha por vértice, anote seus vizinhos e some os graus. Depois localize o triângulo e as duas cadeias que saem dele.',
    conferencia: [
      '(a–d) Há sete vértices. Na ordem 1 a 7, os graus são 1, 2, 3, 2, 3, 2 e 1. O grau máximo é 3. A soma dos graus é 14, logo há 7 arestas.',
      '(e–h) O mínimo é 1, o máximo é 3 e a média é 14/7 = 2. Não há laços. O vértice 1 tem grau 1 e o vértice 3 tem grau 3, portanto o grafo não é regular.',
      '(i–l) A cadeia 1–2–3–4 tem comprimento 3. A cadeia 7–6–5–3–4 é simples porque usa quatro arestas distintas. O único ciclo é 3–4–5–3. Remover qualquer uma de suas três arestas torna o grafo acíclico.',
      '(m–p) O grafo é conexo. As arestas 1–2, 2–3, 5–6 e 6–7 são pontes. Os vértices 2, 3, 5 e 6 são de corte. Por exemplo, retirar 2 isola 1.'
    ],
    checagens: [{ rotulo: 'Grau médio do grafo', tipo: 'numero', respostas: ['2'], dica: 'Divida a soma dos sete graus pela ordem.' }]
  },
  {
    numero: 2, titulo: 'Entradas, saídas, fontes e sumidouros', paginas: [1], topico: 'ordem-graus',
    enunciado: 'Determine os graus de entrada e saída, a quantidade de arcos, as fontes e os sumidouros. Indique um caminho e acrescente um arco que feche um circuito.',
    pista: 'Separe as setas que chegam das que partem. Para fechar um circuito, ligue o fim de um caminho ao início.',
    conferencia: [
      'Os pares (entrada, saída) são 5: (0,1), 7: (0,2), 3: (0,2), 11: (2,3), 8: (2,1), 2: (1,0), 9: (2,0) e 10: (2,0).',
      'Há nove arcos pela soma das saídas. As fontes são 5, 7 e 3. Os sumidouros são 2, 9 e 10.',
      '5 → 11 → 2 é um caminho. Ao acrescentar 2 → 5, ele se fecha em um circuito.'
    ],
    checagens: [{ rotulo: 'Total de arcos', tipo: 'numero', respostas: ['9'], dica: 'Cada arco contribui com uma unidade para a soma dos graus de saída.' }]
  },
  {
    numero: 3, titulo: 'Distinguir regularidade e completude', paginas: [2], topico: 'familias',
    enunciado: 'Decida se o grafo é regular e se é completo. Justifique as duas respostas.',
    pista: 'Conte apenas os pontos azuis. Os cruzamentos das linhas sem ponto marcado não são vértices.',
    conferencia: ['Cada um dos dez vértices tem grau 3. Portanto o grafo é 3-regular.', 'Em K₁₀, cada vértice teria nove vizinhos. O desenho não representa um grafo completo.']
  },
  {
    numero: 4, titulo: 'Contar arestas no grafo das disciplinas', paginas: [2], topico: 'familias',
    enunciado: 'O grafo da figura é completo. Quantas arestas ele possui?',
    pista: 'Conte as disciplinas na borda e calcule o número de pares distintos.',
    conferencia: ['São 12 disciplinas. Cada vértice tem 11 vizinhos.', 'As duas pontas aparecem na soma dos graus. Há 12 × 11/2 = 66 arestas.'],
    checagens: [{ rotulo: 'Número de arestas', tipo: 'numero', respostas: ['66'], dica: 'Use n(n − 1)/2 com o número de pontos azuis.' }]
  },
  {
    numero: 5, titulo: 'Encontrar uma bipartição', paginas: [2], topico: 'familias',
    enunciado: 'Determine se o grafo é bipartido e justifique usando o desenho.',
    pista: 'Observe as duas fileiras e siga cada aresta de uma ponta à outra.',
    conferencia: ['Os três vértices superiores formam uma parte e os cinco inferiores formam a outra.', 'Toda aresta atravessa de uma parte para a outra. Essa divisão comprova que o grafo é bipartido.']
  },
  {
    numero: 6, titulo: 'Reconhecer um bipartido completo', paginas: [3], topico: 'familias',
    enunciado: 'Verifique se o grafo da figura é bipartido completo.',
    pista: 'Para cada vértice da fileira superior, confira quantos da fileira inferior ele alcança por uma aresta.',
    conferencia: ['As partes têm tamanhos 3 e 5. Cada vértice de cima se liga aos cinco de baixo e todas as arestas atravessam as partes.', 'O grafo é K₃,₅ e tem 3 × 5 = 15 arestas.']
  },
  {
    numero: 7, titulo: 'Identificar ligações paralelas', paginas: [3], topico: 'vertices-arestas',
    enunciado: 'Decida se a figura representa um multigrafo e dê um exemplo de aplicação.',
    pista: 'Compare as extremidades das arestas i, j e k.',
    conferencia: ['As três arestas i, j e k unem 5 a 1. Essa multiplicidade caracteriza o multigrafo.', 'Em uma rede de transporte, três linhas de ônibus distintas entre os mesmos dois terminais podem ser três arestas paralelas.']
  },
  {
    numero: 8, titulo: 'Construir o complementar e um subgrafo', paginas: [3], topico: 'subgrafos',
    enunciado: 'Desenhe o complementar do grafo da figura. Dê um subgrafo e verifique se ele é abrangente.',
    pista: 'Com cinco vértices há dez pares possíveis. Risque os seis pares que já aparecem no desenho.',
    conferencia: ['No complementar ficam as quatro arestas ad, ae, be e cd. Os cinco vértices são mantidos.', 'Um exemplo de subgrafo abrangente é o caminho a–b–d–e–c. Usa somente arestas originais e contém todos os vértices.']
  },
  {
    numero: 9, titulo: 'Escolher o subgrafo induzido', paginas: [3], topico: 'subgrafos',
    enunciado: 'Compare (b) e (c) com o grafo (a) e identifique o subgrafo induzido pelos vértices mantidos.',
    pista: 'Observe a ligação entre os vértices 3 e 4.',
    conferencia: ['Retirando 5, ficam os vértices 1, 2, 3 e 4. A aresta 3–4 ainda tem as duas extremidades no conjunto.', 'O desenho (c) conserva todas as ligações entre esses quatro vértices. O desenho (b) omite 3–4.']
  },
  {
    numero: 10, titulo: 'Calcular os dois fechos do vértice 1', paginas: [4], topico: 'malgrange',
    enunciado: 'Calcule o fecho transitivo direto e o inverso de 1 no digrafo da figura.',
    pista: 'Siga primeiro os arcos que saem de 1. Ao inverter a busca, verifique se alguma seta chega a ele.',
    conferencia: ['De 1 chega-se a 2, 3 e 4. Por 2 chega-se a 5 e 7, de 7 a 13, e por 4 chega-se a 9 e 10.', 'R⁺(1) = {1, 2, 3, 4, 5, 7, 9, 10, 13}. Nenhuma seta chega a 1, logo R⁻(1) = {1}.']
  },
  {
    numero: 11, titulo: 'Separar componentes com Malgrange', paginas: [4], topico: 'malgrange',
    enunciado: 'Aplique o algoritmo de Malgrange a cada um dos dois digrafos e determine suas componentes fortemente conexas.',
    pista: 'No primeiro desenho, comece em 2. No segundo, comece em A. Para cada pivô, procure também um caminho de volta.',
    conferencia: ['No primeiro grafo, 2 → 6 → 3 → 2 fecha um circuito. De 2 chega-se também a 1, 4 e 5, que não voltam a 2. Lendo a aresta inferior como 4 → 5, as componentes são {2, 3, 6}, {1}, {4} e {5}.', 'No segundo, A → B → G → F → A reúne quatro vértices. C chega a H e não retorna ao grupo. D e E também ficam fora dos circuitos. A partição é {A, B, F, G}, {C}, {D}, {E} e {H}.']
  },
  {
    numero: 12, titulo: 'Construir grafos com graus e ciclos prescritos', paginas: [4], topico: 'ordem-graus',
    enunciado: 'Desenhe os três grafos dos itens (a), (b) e (c), respeitando as exigências de ordem, grau e comprimento dos ciclos.',
    pista: 'Um laço dá um ciclo de comprimento 1 e duas arestas paralelas permitem um ciclo de comprimento 2.',
    conferencia: ['(a) Desenhe um triângulo. Os três vértices têm grau 2.', '(b) Comece com o quadrado A–B–C–D–A. Acrescente um laço em A, outra aresta AB e a diagonal AC. Os ciclos pedidos são o laço, o par de arestas AB, o triângulo ABC e o quadrado.', '(c) Duplique cada lado do quadrado, sem ligar as diagonais. Cada vértice fica com grau 4 e os vértices opostos continuam sem aresta entre si.']
  },
  {
    numero: 13, titulo: 'Desenhar o grafo completo K₆', paginas: [4], topico: 'familias',
    enunciado: 'Desenhe K₆ e confira as ligações.',
    pista: 'Distribua seis pontos em um círculo e ligue cada par uma única vez.',
    conferencia: ['Cada um dos seis vértices deve ter cinco vizinhos.', 'O desenho tem 6 × 5/2 = 15 arestas. Os cruzamentos internos não representam vértices.'],
    checagens: [{ rotulo: 'Número de arestas em K₆', tipo: 'numero', respostas: ['15'], dica: 'Some seis graus iguais a cinco e divida por dois.' }]
  },
  {
    numero: 14, titulo: 'Desenhar o grafo bipartido K₃,₄', paginas: [4], topico: 'familias',
    enunciado: 'Desenhe K₃,₄ e confira as ligações.',
    pista: 'Marque três pontos de um lado e quatro do outro.',
    conferencia: ['Ligue cada um dos três pontos aos quatro do outro lado. Deixe vazios os pares internos a cada parte.', 'O resultado tem sete vértices e doze arestas. Os três primeiros têm grau 4 e os quatro restantes, grau 3.']
  },
  {
    numero: 15, titulo: 'Comparar a estrela e o pentágono', paginas: [4], topico: 'isomorfismo',
    enunciado: 'Verifique se os desenhos são isomorfos. Em caso afirmativo, exiba uma função que preserve as arestas.',
    pista: 'Comece no ponto 1 da estrela e siga a aresta até 3. Ignore os cruzamentos sem ponto marcado.',
    conferencia: ['A estrela percorre o ciclo 1–3–5–2–4–1. O pentágono percorre a–b–c–d–e–a.', 'A bijeção 1 ↦ a, 3 ↦ b, 5 ↦ c, 2 ↦ d, 4 ↦ e leva as cinco arestas da estrela exatamente às cinco arestas do pentágono.']
  },
  {
    numero: 16, titulo: 'Reconstruir o grafo pela matriz triangular', paginas: [5], topico: 'representacoes',
    enunciado: 'Desenhe o grafo não orientado descrito pela parte triangular inferior da matriz de adjacência.',
    pista: 'Numere os vértices de 1 a 4 e leia a entrada da linha i, coluna j como a quantidade de ligações entre i e j.',
    conferencia: ['Fora da diagonal aparecem uma aresta 1–2, uma 2–3, uma 2–4 e duas arestas paralelas 3–4.', 'Lendo a diagonal como o número de laços, desenhe dois laços em 1 e um em 3. A reflexão do triângulo completa a matriz e não acrescenta outras arestas.']
  }
];
