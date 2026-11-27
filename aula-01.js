// Cada exemplo usa o slide indicado por pagina, contando a capa como página 1.
function topicoAula01(id, titulo, paginas, pagina, descricao, pontos, exemplo, etapas) {
  return {
    id, titulo, paginas, pagina, pontos, figura: 'aula-01/p' + pagina,
    alt: descricao, legenda: 'Aula 01 · p. ' + pagina,
    exemplo: { titulo: exemplo, pagina, etapas }
  };
}

const aula01 = {
  id: '01', prova: 'P1', titulo: 'Conceitos básicos de grafos', cor: 'teal', simbolo: '○',
  resumo: 'Das pontes de Königsberg às componentes fortemente conexas.',
  topicos: [
    topicoAula01('modelagem', 'Como transformar um problema em grafo', '7–17, 19–52', 10,
      'As sete pontes de Königsberg ligam quatro porções de terra.',
      [
        'Comece pela pergunta: é possível atravessar cada uma das sete pontes uma única vez? Para respondê-la, basta saber que porções de terra cada ponte liga.',
        'Desenhe um vértice para cada porção de terra e uma aresta para cada ponte. Duas pontes entre as mesmas margens viram duas arestas distintas.',
        'A escolha depende da pergunta. Em uma rede de voos, uma cidade pode ser um vértice e cada voo direto, um arco da origem ao destino.'
      ], 'Por que o passeio pelas sete pontes é impossível?', [
        ['Conte as pontes em cada margem', 'Uma região toca cinco pontes. Cada uma das outras três toca três.', 'Graus: 5, 3, 3 e 3'],
        ['Forme pares de entrada e saída', 'Cada passagem por uma região intermediária usa duas pontes. Só o início e o fim podem ter uma ponte sem par.', '4 regiões de grau ímpar > 2 extremos possíveis']
      ]),
    topicoAula01('vertices-arestas', 'Vértices, arestas e orientação', '53–87', 69,
      'Cinco vértices com um laço em v₃ e duas arestas paralelas entre v₂ e v₅.',
      [
        'O conjunto V contém os vértices e E contém as arestas. A função de incidência associa cada aresta às suas duas extremidades. Dois vértices são adjacentes quando uma aresta os liga.',
        'Em um digrafo, o arco (u, v) sai de u e chega a v. A relação “é mãe ou pai de” tem direção. Já uma ponte pode ser atravessada nos dois sentidos.',
        'Um laço tem as duas pontas no mesmo vértice. Arestas paralelas são ligações distintas entre o mesmo par. Um grafo simples não tem laços nem arestas paralelas.'
      ], 'Ler a função de incidência de G', [
        ['Localize uma ligação de cada tipo', 'e₁ une vértices diferentes. As duas pontas de e₃ coincidem.', 'e₁ = (v₁, v₂) e e₃ = (v₃, v₃)'],
        ['Conte as ligações com nomes distintos', 'e₇ e e₈ têm as mesmas extremidades e ocupam duas posições em E.', '|V| = 5 e |E| = 8']
      ]),
    topicoAula01('representacoes', 'Representar um grafo por matriz ou lista', '88–120', 92,
      'Grafo com vértices de a até e e sua matriz de adjacência simétrica.',
      [
        'Na matriz de adjacência, escolha a mesma ordem para linhas e colunas. Num grafo simples, escreva 1 quando existe ligação e 0 quando ela falta. Num digrafo, leia da linha de origem para a coluna de destino.',
        'No caso não orientado a matriz é simétrica. Basta ler um dos triângulos para reconstruir as arestas. Em um multigrafo, registre a multiplicidade e confira a convenção adotada para os laços.',
        'A lista de adjacência guarda os vizinhos de cada vértice. Para grafos ponderados, anote também o peso de cada ligação. Na matriz de incidência, cada coluna representa uma aresta. O slide 104 usa +1 na origem e −1 no destino de um arco entre vértices distintos.'
      ], 'Passar da linha b para a lista de vizinhos', [
        ['Fixe a ordem das colunas', 'Na linha b do slide, os valores 1 aparecem nas colunas a, c e d.', 'Colunas (a, b, c, d, e) → linha b = (1, 0, 1, 1, 0)'],
        ['Escreva os vizinhos', 'As três posições marcadas correspondem às três arestas incidentes em b.', 'Adj(b) = {a, c, d}']
      ]),
    topicoAula01('ordem-graus', 'Ordem, grau e contagem de arestas', '124–137', 129,
      'O slide soma os graus em um grafo não orientado e compara entradas e saídas em um digrafo.',
      [
        'A ordem é o número de vértices. Para achar o grau de um vértice não orientado, conte as pontas de aresta que o tocam. Um laço contribui com duas pontas.',
        'Na terminologia da aula, o grau do grafo é o maior grau de seus vértices. O grau médio é a soma dos graus dividida pela ordem. Um grafo regular tem o mesmo grau em todos os vértices.',
        'Em um digrafo, conte entradas e saídas separadamente. Cada arco contribui uma vez para cada total. Uma fonte tem grau de entrada zero. Um sumidouro tem grau de saída zero.'
      ], 'Conferir a contagem sem enumerar as arestas', [
        ['Some os graus do primeiro desenho', 'O vértice isolado entra na contagem da ordem e contribui zero para a soma.', '3 + 3 + 3 + 2 + 2 + 1 + 0 = 14'],
        ['Conte cada aresta uma vez', 'Cada aresta forneceu duas pontas à soma. O mesmo total também permite achar a média.', '|E| = 14/2 = 7 e grau médio = 14/7 = 2']
      ]),
    topicoAula01('familias', 'Grafos completos, regulares e bipartidos', '136–146', 142,
      'Duas partes de três vértices com todas as ligações entre partes.',
      [
        'Em Kₙ cada par de vértices distintos tem uma aresta. Cada vértice tem grau n − 1 e há n(n − 1)/2 arestas.',
        'Um grafo bipartido admite uma divisão em duas partes, com toda aresta ligando partes diferentes. Em Kᵣ,ₛ, cada um dos r vértices de uma parte está ligado aos s da outra.',
        'Um rótulo identifica um vértice ou uma aresta. Um peso pode representar distância, tempo ou custo. Essas informações complementam as ligações do modelo.'
      ], 'Contar as arestas de K₃,₃', [
        ['Escolha uma das partes', 'Cada um dos seus três vértices tem três vizinhos na outra parte.', 'Grau de cada vértice = 3'],
        ['Conte a partir dessa parte', 'Cada aresta tem exatamente uma ponta no lado escolhido, então entra uma única vez.', '|E| = 3 × 3 = 9']
      ]),
    topicoAula01('subgrafos', 'Complementar, subgrafo abrangente e induzido', '147–160', 155,
      'O slide destaca um subconjunto de vértices e conserva todas as ligações entre eles.',
      [
        'Para construir o complementar de um grafo simples, mantenha os vértices e ligue cada par distinto que estava sem aresta.',
        'Um subgrafo usa vértices e arestas do grafo original. Se for abrangente, precisa manter todos os vértices, inclusive os que ficarem isolados.',
        'Para induzir um subgrafo por vértices, escolha os vértices e conserve todas as arestas originais entre eles. Na indução por arestas, escolha as arestas e inclua suas extremidades.'
      ], 'Decidir quais arestas sobrevivem à seleção', [
        ['Marque as extremidades', 'Para cada aresta do desenho, verifique se as duas pontas estão entre os vértices selecionados.', 'u e v selecionados ⇒ conservar cada aresta uv existente'],
        ['Teste a retirada de uma ligação interna', 'Se apagar uma dessas arestas mantendo suas duas pontas, o resultado continua sendo subgrafo, mas perde a condição de induzido pelo conjunto escolhido.', 'E(G[S]) contém todas as arestas de G internas a S']
      ]),
    topicoAula01('percursos', 'Cadeias, caminhos, ciclos e distâncias', '161–169', 168,
      'O slide calcula distâncias entre cinco vértices e as reúne no índice de Wiener.',
      [
        'Na convenção dos slides, uma cadeia segue arestas consecutivas e pode ignorar sua orientação. É simples quando não repete aresta e elementar quando não repete vértice. Seu comprimento é o número de arestas percorridas.',
        'Um caminho em um digrafo respeita o sentido dos arcos. Uma cadeia simples e fechada forma um ciclo. Se também segue a orientação, forma um circuito.',
        'Em um grafo sem pesos, a distância é o menor número de arestas de um percurso entre os vértices. Em um grafo não orientado e conexo, o índice de Wiener soma essas distâncias uma vez por par distinto.'
      ], 'Somar as distâncias no exemplo G(1)', [
        ['Comece no vértice 1', 'As distâncias aos quatro outros vértices são 1, 1, 2 e 2.', 'Soma a partir de 1 = 6'],
        ['Retire a dupla contagem', 'As cinco somas contam a ida e a volta de cada par. Divida o total por dois.', 'W = (6 + 5 + 5 + 6 + 6)/2 = 14']
      ]),
    topicoAula01('conexidade', 'Conexidade, pontes e vértices de corte', '177–183, 199–201', 200,
      'V₆ é a única ligação entre V₅ e o restante do grafo.',
      [
        'Uma componente conexa é um conjunto maximal de vértices ligados por cadeias. Para testar a conexidade simples em um grafo orientado, ignore a direção das setas.',
        'Na conexidade semi-forte, para cada par existe um caminho orientado em pelo menos um sentido. Na forte, existe caminho nos dois sentidos para todo par.',
        'Para testar um vértice de corte, remova-o com todas as arestas incidentes. Para testar uma ponte, remova só a aresta. Em ambos os testes, compare o número de componentes antes e depois.'
      ], 'O que acontece ao retirar V₆?', [
        ['Identifique a passagem', 'V₅ só alcança os outros vértices por V₆.', 'V₅ → V₆ → restante do grafo'],
        ['Remova V₆ e conte', 'V₅ fica isolado e os demais vértices restantes continuam ligados entre si.', '1 componente → 2 componentes']
      ]),
    topicoAula01('malgrange', 'Fechos transitivos e algoritmo de Malgrange', '170–176, 183–198', 193,
      'Primeira fase de Malgrange com os dois fechos de A e sua interseção.',
      [
        'Escolha um vértice x. Marque x e siga as setas até esgotar os novos destinos. Esse conjunto é o fecho direto R⁺(x).',
        'Recomece em x e percorra as setas ao contrário. Os vértices encontrados conseguem chegar a x no grafo original e formam R⁻(x). O próprio x pertence aos dois fechos.',
        'A interseção contém quem pode ir até x e voltar. Ela dá a componente fortemente conexa de x. Retire essa componente e repita no grafo restante, incluindo os vértices que sobrarem sozinhos.'
      ], 'Separar as componentes do exemplo dos slides', [
        ['Compare os fechos de A', 'A alcança cinco vértices e pode ser alcançado pelos oito. Só os cinco comuns ficam na primeira componente.', 'R⁺(A) ∩ R⁻(A) = {A, B, F, G, H}'],
        ['Recomece em C', 'No grafo restante, C, D e E se alcançam mutuamente. Os dois grupos cobrem os oito vértices.', 'Segunda componente = {C, D, E} (p. 195–197)']
      ]),
    topicoAula01('isomorfismo', 'Reconhecer grafos isomorfos', '202', 202,
      'Dois desenhos de um grafo de seis vértices e a correspondência entre suas letras e números.',
      [
        'Um isomorfismo é uma bijeção entre os vértices que preserva a adjacência nos dois sentidos. Mudar a posição dos pontos no papel pode esconder a mesma estrutura.',
        'Compare ordem, número de arestas e graus. Uma diferença já descarta o isomorfismo. Se os valores coincidem, procure uma correspondência e teste as ligações.'
      ], 'Ler a correspondência indicada no slide', [
        ['Associe cada letra a um número', 'Use todas as imagens uma única vez.', 'a ↦ 2, b ↦ 1, c ↦ 3, d ↦ 4, e ↦ 6, f ↦ 5'],
        ['Confira os pares', 'Substitua as pontas de cada aresta pelo número correspondente e confira o conjunto de ligações no segundo desenho.', 'uv ∈ E₁ ⇔ f(u)f(v) ∈ E₂']
      ]),
    topicoAula01('arvores-florestas', 'Árvores e florestas', '203–205', 203,
      'O slide apresenta uma árvore e condições equivalentes para reconhecê-la.',
      [
        'Uma árvore é um grafo não orientado, conexo e sem ciclos. Entre dois vértices existe um único caminho simples.',
        'Uma floresta é formada por componentes que são árvores. Uma arborescência orientada a partir da raiz tem um único caminho dirigido da raiz a cada vértice.'
      ], 'Prever o efeito de remover uma aresta da árvore', [
        ['Escolha uma aresta uv', 'Na árvore, a própria aresta é o único caminho simples entre u e v. Uma segunda rota fecharia um ciclo.', 'Uma árvore com n vértices tem n − 1 arestas'],
        ['Separe as extremidades', 'Ao apagar uv, cada lado continua sendo uma árvore. A floresta resultante tem duas componentes.', 'Toda aresta da árvore é uma ponte']
      ])
  ]
};
