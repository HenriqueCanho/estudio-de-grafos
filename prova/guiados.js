const roteiros = [
  {
    id: 'malgrange', titulo: 'Questões 1 e 2 · Malgrange',
    contexto: 'As setas são T1→T2,T5; T2→T1,T4; T3→T6,T7; T4→T2,T5; T5→T1,T4; T6→T3,T7; T7→T2,T4,T5. Uma sessão reúne quem consegue ir e voltar.',
    passos: [
      { pergunta: 'Começando em T1, siga as setas até esgotar as descobertas. Qual é R⁺(T1)?', opcoes: ['{T1, T2, T4, T5}', '{T1, T2, T3, T4, T5, T6, T7}', '{T1, T2, T5}'], correta: 0, explicacao: 'T1 alcança T2 e T5. T2 ou T5 alcançam T4. Das quatro não sai seta para T3, T6 ou T7.', dica: 'Depois dos vizinhos diretos de T1, examine também as saídas de cada um deles.' },
      { pergunta: 'Agora procure todos que conseguem chegar a T1. Qual é R⁻(T1)?', opcoes: ['{T1, T2, T4, T5}', '{T1, T2, T4, T5, T7}', '{T1, T2, T3, T4, T5, T6, T7}'], correta: 2, explicacao: 'T2 e T5 apontam para T1. T4 e T7 chegam a esse grupo. T3 e T6 chegam a T7, logo os sete alcançam T1.', dica: 'Siga as setas ao contrário, inclusive a partir dos vértices que acabou de encontrar.' },
      { pergunta: 'Qual é a interseção desses dois fechos?', opcoes: ['{T1, T2, T4, T5}', '{T3, T6}', '{T7}'], correta: 0, explicacao: 'Só T1, T2, T4 e T5 aparecem nos dois conjuntos. Essa é uma componente fortemente conexa.', dica: 'Conserve apenas quem aparece tanto no fecho direto quanto no inverso.' },
      { pergunta: 'Depois de separar essa componente, qual companhia fica sozinha?', opcoes: ['T6', 'T7', 'T2'], correta: 1, explicacao: 'T3 e T6 formam outra componente, pois T3→T6 e T6→T3. T7 sai para outras companhias, mas elas não conseguem voltar a T7. Questão 1: T7. Questão 2: T3 e T2 não pertencem à mesma componente, alternativa e.', dica: 'T3 e T6 apontam uma para a outra. Veja se alguém consegue retornar a T7.' }
    ]
  },
  {
    id: 'dijkstra', titulo: 'Questão 3 · Dijkstra',
    contexto: 'Procure a rota de menor tempo de DOC a EXP. Conexões relevantes: DOC→SEP 50, DOC→MON 70, SEP→QUA 40, MON→INS 20, MON→EMB 50, QUA→INS 20, QUA→EMB 20 e EMB→EXP 40 segundos.',
    passos: [
      { pergunta: 'Partindo de DOC com custo zero, quais estimativas iniciais recebem SEP e MON?', opcoes: ['SEP = 50 e MON = 70', 'SEP = 1 e MON = 1', 'SEP = 70 e MON = 50'], correta: 0, explicacao: 'Some zero ao peso de cada saída direta. Todos os outros começam em ∞.', dica: 'Leia os pesos das duas saídas de DOC.' },
      { pergunta: 'SEP tem a menor estimativa aberta. Quanto custa chegar a QUA por SEP?', opcoes: ['40', '90', '120'], correta: 1, explicacao: 'O custo acumulado em SEP é 50. O trecho SEP→QUA acrescenta 40, resultando em QUA = 90.', dica: 'Some o custo para chegar a SEP ao peso da saída SEP→QUA.' },
      { pergunta: 'Após MON, EMB custa 120. QUA também custa 90. Ao examinarmos QUA→EMB, qual estimativa de EMB fica?', opcoes: ['120', '110', '20'], correta: 1, explicacao: 'Por QUA, o custo é 90 + 20 = 110. Compare com 120 e mantenha o menor. O predecessor de EMB passa a ser QUA.', dica: 'O valor da aresta é apenas uma parte do custo acumulado.' },
      { pergunta: 'Por EMB, a EXP custa quanto? Qual é a rota obtida pelos predecessores?', opcoes: ['150 · DOC→SEP→QUA→EMB→EXP', '150 · DOC→MON→EMB→EXP', '110 · DOC→SEP→QUA→EMB→EXP'], correta: 0, explicacao: 'EMB custa 110 e EMB→EXP custa 40. Voltando pelos predecessores temos EXP←EMB←QUA←SEP←DOC. A opção d da prova custa 150 segundos.', dica: 'Some 40 a EMB e siga o predecessor de EMB, que acabou de mudar.' }
    ]
  },
  {
    id: 'euler', titulo: 'Questão 4 · percurso pelas ruas',
    contexto: 'O veículo parte de R1, deve percorrer cada rua uma única vez e retornar a R1. No desenho, conte as arestas de cada ponto, incluindo as linhas que se cruzam sem criar um ponto.',
    passos: [
      { pergunta: 'A tarefa pede qual tipo de percurso?', opcoes: ['Um circuito euleriano', 'Um caminho mínimo entre dois pontos', 'Uma árvore geradora mínima'], correta: 0, explicacao: 'O enunciado exige cobrir cada aresta uma vez e voltar à partida. Essas são as condições de um circuito euleriano.', dica: 'Observe se a exigência recai sobre todas as ruas e se o início coincide com o fim.' },
      { pergunta: 'Quais são os graus de R1, R2 e R5 no desenho?', opcoes: ['2, 4 e 6', '1, 4 e 5', '2, 3 e 5'], correta: 0, explicacao: 'R1 liga-se a R3 e R8. R2 liga-se a R3, R4, R5 e R6. R5 liga-se a R2, R3, R4, R6, R7 e R8.', dica: 'Conte cada linha que termina no ponto. Um cruzamento sem ponto marcado não divide a rua.' },
      { pergunta: 'As ruas estão conectadas e todos os dez pontos têm grau par. O que podemos concluir?', opcoes: ['Existe circuito euleriano a partir de R1', 'O percurso só pode começar em um ponto ímpar', 'Precisamos repetir uma rua'], correta: 0, explicacao: 'Em um grafo não orientado conexo com todos os graus pares, há um circuito euleriano. Ele pode partir de R1.', dica: 'Aplique o critério de Euler aos graus pares e à conectividade.' },
      { pergunta: 'A prova afirma que o percurso é possível a partir de R1, mas seria impossível se começasse em R7. Essa afirmação está correta?', opcoes: ['Sim, apenas R1 pode ser partida', 'Não. Um circuito pode começar em R7', 'Não, porque nenhuma partida funciona'], correta: 1, explicacao: 'Como R7 pertence ao grafo conexo e todos os graus são pares, o mesmo circuito pode ser iniciado em R7. A alternativa correta da questão é c.', dica: 'Um circuito retorna à partida e pode ser recomeçado em qualquer vértice que pertença a ele.' }
    ]
  },
  {
    id: 'kruskal', titulo: 'Questão 5 · pontes entre ilhas',
    contexto: 'Ligações da fotografia: H–L=1, M–J=1, H–K=2, K–L=3, H–I=4, L–I=5, M–I=6, I–J=8 e L–M=9. Comece com uma componente para cada ilha.',
    passos: [
      { pergunta: 'Quais arestas de menor peso entram primeiro?', opcoes: ['H–L e M–J, ambas de peso 1', 'H–K e K–L', 'H–I e L–I'], correta: 0, explicacao: 'As duas arestas têm peso 1 e conectam pares ainda separados. Agora há as componentes {H,L} e {M,J}, enquanto K e I seguem isolados.', dica: 'Ordene todas as ligações por peso e comece pelas menores.' },
      { pergunta: 'Aceite H–K, de peso 2. O que fazer com K–L, de peso 3?', opcoes: ['Aceitar, pois 3 é pequeno', 'Descartar, pois K e L já estão ligados por H', 'Descartar H–K para usar K–L'], correta: 1, explicacao: 'Após H–K, a componente é {H,K,L}. Acrescentar K–L fecharia o ciclo K–H–L–K.', dica: 'Verifique se as duas pontas já pertencem à mesma componente.' },
      { pergunta: 'H–I, de peso 4, entra. E L–I, de peso 5?', opcoes: ['As duas entram', 'H–I entra e L–I é descartada', 'As duas são descartadas'], correta: 1, explicacao: 'H–I incorpora I à componente {H,K,L}. Depois disso, L e I já estão conectados, então L–I fecharia um ciclo.', dica: 'Atualize as componentes depois de cada escolha.' },
      { pergunta: 'Qual aresta une as duas componentes restantes e qual é o custo total?', opcoes: ['I–M, custo total 14', 'I–J, custo total 16', 'L–M, custo total 17'], correta: 0, explicacao: 'I–M pesa 6 e une {H,I,K,L} a {M,J}. A árvore tem cinco arestas e custo 1 + 1 + 2 + 4 + 6 = 14.', dica: 'Compare as arestas restantes que ligam a componente de M e J à outra.' }
    ]
  },
  {
    id: 'floyd', titulo: 'Floyd–Warshall · exemplo da Aula 02',
    contexto: 'A questão 6 aparece na resolução, mas seu enunciado completo não está nas fotos. Para praticar o mesmo raciocínio, use a matriz da questão 6 da lista da Aula 02: 1→2=8, 1→3=5, 2→1=3 e 3→2=2.',
    passos: [
      { pergunta: 'Na matriz inicial, qual é a distância de 2 até 3?', opcoes: ['∞', '0', '5'], correta: 0, explicacao: 'Não há arco direto de 2 até 3. Antes das rodadas, essa posição começa em ∞.', dica: 'A matriz inicial guarda ligações diretas, não rotas com intermediários.' },
      { pergunta: 'Usando o vértice 1 como intermediário, quanto passa a valer D[2,3]?', opcoes: ['8', '3', '∞'], correta: 0, explicacao: 'Compare ∞ com D[2,1] + D[1,3] = 3 + 5 = 8. A rota 2→1→3 melhora a posição.', dica: 'Aplique mín(valor atual, custo até 1 + custo de 1 até o destino).' },
      { pergunta: 'Depois, usando 3 como intermediário, D[1,2] melhora de 8 para quanto?', opcoes: ['7', '10', '8'], correta: 0, explicacao: 'D[1,3] + D[3,2] = 5 + 2 = 7, menor que o arco direto de custo 8.', dica: 'Compare a ligação direta 1→2 com a rota 1→3→2.' }
    ]
  },
  {
    id: 'interpretar', titulo: 'Questões 7 e 8 · justificar as alternativas',
    contexto: 'Use as afirmações da prova para identificar a regra e produzir uma justificativa curta.',
    passos: [
      { pergunta: 'Uma árvore geradora mínima sempre contém o caminho de menor custo entre qualquer par de vértices do grafo original?', opcoes: ['Não', 'Sim'], correta: 0, explicacao: 'Kruskal minimiza a soma da árvore inteira. Uma aresta que ficou fora pode oferecer uma rota mais curta entre um par específico.', dica: 'Compare o objetivo de conectar toda a rede com o de minimizar uma única rota.' },
      { pergunta: 'Na questão 7, se um caminho mínimo de O a D passa por V, o trecho de V a D também é mínimo entre V e D?', opcoes: ['Sim', 'Não'], correta: 0, explicacao: 'Se houvesse um trecho V→D mais barato, poderíamos substituí-lo e obter um caminho O→D mais barato. Assim a afirmação III da prova é falsa, e somente I é verdadeira.', dica: 'Imagine substituir o trecho final por outro mais barato.' },
      { pergunta: 'Na questão 8, o grafo é ponderado e tem seis vértices. As arestas desenhadas possuem setas?', opcoes: ['Não. É não direcionado', 'Sim. É direcionado'], correta: 0, explicacao: 'Os números são pesos e as linhas não têm setas. Portanto, a afirmação I é falsa.', dica: 'Peso e direção são características diferentes. Procure pontas de seta.' },
      { pergunta: 'A1 e A5 têm grau 3. A árvore geradora possui quantos vértices?', opcoes: ['6 vértices', '5 vértices', '3 vértices'], correta: 0, explicacao: 'A árvore geradora inclui os seis vértices e possui cinco arestas. Como há dois ímpares, não há circuito euleriano fechado. Apenas III é verdadeira, alternativa c.', dica: 'A árvore geradora preserva todos os vértices do grafo conectado.' }
    ]
  }
];

const estadosGuiados = new Map();
const areaGuiados = document.createElement('section');
areaGuiados.className = 'etapa area-guiados';
areaGuiados.id = 'exercicios-guiados';
areaGuiados.innerHTML = '<p class="tag">Prática acompanhada</p><h2>Resolva a prova passo a passo</h2><p>Escolha uma questão, faça cada decisão e leia a explicação. Você pode tentar novamente quantas vezes quiser.</p><div class="lista-guiados"></div>';
document.querySelector('#conteudo').append(areaGuiados);
document.querySelector('#menu').insertAdjacentHTML('beforeend', '<a href="#exercicios-guiados">Exercícios guiados</a>');

function mostrarGuiado(roteiro) {
  const caixa = document.querySelector('[data-roteiro="' + roteiro.id + '"]');
  const estado = estadosGuiados.get(roteiro.id) || { passo: 0 };
  if (estado.passo >= roteiro.passos.length) {
    caixa.innerHTML = '<div class="conclusao-guiado" role="status"><strong>Exercício concluído</strong><p>Você percorreu as decisões desta resolução. Refaça o exercício para praticar sem consultar os passos anteriores.</p><button type="button" data-reiniciar="' + roteiro.id + '">Refazer exercício</button></div>';
    return;
  }
  const passo = roteiro.passos[estado.passo];
  caixa.innerHTML = '<p class="etapa-guiado">Passo ' + (estado.passo + 1) + ' de ' + roteiro.passos.length + '</p>' +
    '<p class="pergunta-guiado">' + passo.pergunta + '</p>' +
    '<form data-guiado="' + roteiro.id + '"><fieldset><legend class="sr-only">Escolha uma resposta</legend>' +
    passo.opcoes.map((opcao, i) => '<label class="opcao"><input type="radio" name="resposta" value="' + i + '" required> ' + opcao + '</label>').join('') +
    '<button type="submit">Conferir passo</button><div class="feedback-guiado" role="status"></div></fieldset></form>' +
    '<details class="dica-guiado"><summary>Preciso de uma dica</summary><p>' + passo.dica + '</p></details>';
}

document.querySelector('.lista-guiados').innerHTML = roteiros.map(roteiro =>
  '<details class="cartao-guiado" id="guiado-' + roteiro.id + '"><summary>' + roteiro.titulo + '<span>' + roteiro.passos.length + ' passos</span></summary>' +
  '<div class="corpo-guiado"><p class="contexto-guiado">' + roteiro.contexto + '</p><div data-roteiro="' + roteiro.id + '"></div></div></details>'
).join('');
roteiros.forEach(mostrarGuiado);

document.addEventListener('submit', evento => {
  const id = evento.target.dataset.guiado;
  if (!id) return;
  evento.preventDefault();
  const roteiro = roteiros.find(item => item.id === id);
  const estado = estadosGuiados.get(id) || { passo: 0 };
  const passo = roteiro.passos[estado.passo];
  const resposta = Number(new FormData(evento.target).get('resposta'));
  const feedback = evento.target.querySelector('.feedback-guiado');
  if (resposta !== passo.correta) {
    feedback.innerHTML = '<p class="feedback-erro">Ainda não. ' + passo.dica + '</p>';
    return;
  }
  evento.target.querySelectorAll('input, button').forEach(campo => { campo.disabled = true; });
  feedback.innerHTML = '<p class="feedback-acerto"><strong>Isso!</strong> ' + passo.explicacao + '</p><button type="button" data-proximo="' + id + '">' + (estado.passo + 1 === roteiro.passos.length ? 'Concluir exercício' : 'Próximo passo') + '</button>';
});

document.addEventListener('click', evento => {
  const id = evento.target.dataset.proximo || evento.target.dataset.reiniciar;
  if (!id) return;
  const roteiro = roteiros.find(item => item.id === id);
  const estado = estadosGuiados.get(id) || { passo: 0 };
  estadosGuiados.set(id, { passo: evento.target.dataset.reiniciar ? 0 : estado.passo + 1 });
  mostrarGuiado(roteiro);
  document.querySelector('[data-roteiro="' + id + '"]').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
