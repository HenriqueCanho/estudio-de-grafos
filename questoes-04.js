// A questão 3 reúne dez desenhos. A numeração interna mantém um rascunho por grafo.
function grafoDaLista04(indice, titulo, pista, justificativa, impares, percurso = '') {
  const checagens = [{
    rotulo: 'Quantos vértices têm grau ímpar?', tipo: 'numero', respostas: [String(impares)],
    dica: 'Registre o grau de cada vértice marcado e conte os valores ímpares.'
  }];
  const conferencia = [...justificativa];
  if (percurso) {
    conferencia.push('Um percurso possível: ' + percurso + '.');
    checagens.push({
      rotulo: 'Seu percurso, com os vértices separados por espaços ou traços',
      tipo: 'trilha', percurso,
      dica: 'Confira os pares consecutivos. Devem percorrer cada aresta do desenho exatamente uma vez.'
    });
  }
  return {
    numero: indice + 2, rotulo: 'Questão 3 · Grafo ' + indice, titulo, paginas: [indice <= 7 ? 2 : 3],
    topico: impares === 0 ? 'hierholzer' : impares === 2 ? 'trilha-aberta-euler' : 'graus-euler',
    enunciado: 'Classifique o grafo da figura. Se houver circuito euleriano, construa um com Hierholzer. Caso contrário, determine se existe uma trilha euleriana aberta e justifique pelos graus.',
    pista, conferencia, checagens
  };
}

const questoes04 = [
  {
    numero: 1, rotulo: 'Questão 1', titulo: 'Testar o depoimento no caso Count Van Diamond', paginas: [1], topico: 'graus-euler',
    enunciado: 'O jardineiro diz ter saído da área externa, atravessado cada porta da residência exatamente uma vez e voltado à área externa. Use a planta para avaliar o relato e identificar quem passa a ser suspeito.',
    pista: 'Trate cada porta como uma aresta, inclusive quando dois ambientes compartilham mais de uma porta. Conte as portas da sala principal e do quarto principal.',
    conferencia: [
      'A sala principal tem cinco portas: uma para o bar, uma para o quarto principal, uma para a sala da piscina e duas para a sala de jogos.',
      'O quarto principal também tem cinco portas: uma para o bar, uma para a sala principal, duas para o quarto da empregada e uma para a sala da piscina. Os outros ambientes têm grau par, incluindo a área externa, de grau 2.',
      'A trilha que usa todas as portas tem de começar em um desses dois ambientes ímpares e terminar no outro. O circuito narrado pelo jardineiro é impossível. A contradição faz dele o principal suspeito do enunciado. A planta permite verificar o trajeto, mas a autoria do crime exigiria outras evidências.'
    ],
    checagens: [{ rotulo: 'Número de ambientes de grau ímpar', tipo: 'numero', respostas: ['2'], dica: 'Conte cada abertura da planta, inclusive as portas paralelas.' }]
  },
  {
    numero: 2, rotulo: 'Questão 2', titulo: 'Pavimentar as estradas e voltar a Santana', paginas: [1, 2], topico: 'trilha-aberta-euler',
    enunciado: 'Tertuliano promete pavimentar cada estrada uma vez, em sequência, partindo da cidade 1 e voltando a ela. Verifique a promessa para a rede completa e depois supondo que outra empresa assuma o trecho 1–5–9–10.',
    pista: 'Some os x de cada linha. Retirar um trecho de três estradas altera o grau dos extremos em uma unidade e o dos vértices internos em duas.',
    conferencia: [
      'Na ordem das cidades 1 a 10, os graus são 3, 4, 4, 4, 8, 4, 4, 5, 3 e 5. Os vértices 1, 8, 9 e 10 são ímpares. Com quatro ímpares, a rede completa não admite a caminhada prometida.',
      'Retire as estradas 1–5, 5–9 e 9–10. Os novos graus são 2, 4, 4, 4, 6, 4, 4, 5, 1 e 4. As 19 estradas restantes continuam conectadas.',
      'Agora existe trilha aberta entre 8 e 9. A promessa de sair de Santana e voltar a Santana continua impossível. Uma trilha válida é 8–10–4–2–1–3–2–5–3–6–10–7–4–5–6–8–5–7–8–9.'
    ],
    checagens: [
      { rotulo: 'Número de cidades de grau ímpar na rede completa', tipo: 'numero', respostas: ['4'], dica: 'Olhe as linhas 1, 8, 9 e 10 da matriz.' },
      { rotulo: 'Trilha da rede restante, com os vértices separados por espaços ou traços', tipo: 'trilha', percurso: '8–10–4–2–1–3–2–5–3–6–10–7–4–5–6–8–5–7–8–9', dica: 'Use as 19 estradas restantes e mantenha 8 e 9 como extremos.' }
    ]
  },
  grafoDaLista04(1, 'Rede de oito vértices',
    'Observe em quais vértices chegam exatamente três arestas.',
    ['Os graus de 1 a 8 são 2, 3, 3, 2, 4, 2, 2 e 4. Somente 2 e 3 são ímpares.',
     'A rede é conexa. Para atravessar suas onze arestas, comece em 2 e termine em 3, ou faça o sentido inverso.'],
    2, '2–1–8–2–3–4–5–6–7–8–5–3'),
  grafoDaLista04(2, 'Rede de nove vértices com centro em 7',
    'Conte as seis ligações de 7. O cruzamento entre as duas diagonais abaixo de 7 não tem vértice marcado.',
    ['Os graus de 1 a 9 são 2, 4, 2, 4, 2, 2, 6, 2 e 4. O grafo é conexo e admite circuito.',
     'Comece com 1–2–9–1. Encaixe 2–4–3–7–2 em 2 e 9–7–8–9 em 9. Na passagem por 7 dentro deste último ciclo, encaixe 7–4–5–6–7.'],
    0, '1–2–4–3–7–2–9–7–4–5–6–7–8–9–1'),
  grafoDaLista04(3, 'Pentágono completo de A a E',
    'Percorra primeiro o contorno e veja que figura formam as diagonais restantes.',
    ['Cada vértice de K₅ tem grau 4. O circuito precisa cobrir 5 × 4/2 = 10 arestas.',
     'Hierholzer pode unir o contorno A–B–C–D–E–A ao ciclo das diagonais A–C–E–B–D–A no vértice A.'],
    0, 'A–B–C–D–E–A–C–E–B–D–A'),
  grafoDaLista04(4, 'Duas colunas com três vértices cada',
    'Separe as letras da coluna esquerda das letras da direita.',
    ['A, F e E ligam-se a B, C e D. Todos os seis vértices têm grau 3.',
     'Há seis ímpares. Nenhuma trilha, aberta ou fechada, percorre as nove arestas exatamente uma vez.'], 6),
  grafoDaLista04(5, 'Duas fileiras de a até f',
    'Acompanhe cada traço de uma letra superior até a letra inferior correspondente.',
    ['As partes de K₃,₃ são {a, b, c} e {d, e, f}. Cada vértice tem três vizinhos e há seis ímpares.',
     'As interseções internas das linhas não têm letras nem pontos. O grafo não admite trilha euleriana.'], 6),
  grafoDaLista04(6, 'Pentágono completo de a até e',
    'Retire o ciclo do contorno a–b–d–e–c–a. Procure outro ciclo nas cinco arestas que sobraram.',
    ['Os cinco vértices têm grau 4. O grafo é conexo e tem dez arestas.',
     'Ao contorno a–b–d–e–c–a, encaixe a–d–c–b–e–a no vértice a.'],
    0, 'a–b–d–e–c–a–d–c–b–e–a'),
  grafoDaLista04(7, 'Grafo de seis vértices com d no centro',
    'As quatro arestas de d chegam a b, c, e e f. Conte as incidências dos demais vértices.',
    ['Os seis vértices têm grau 4 e o desenho é conexo. O circuito percorre 6 × 4/2 = 12 arestas.',
     'Comece com a–b–c–a e em a acrescente a–e–b–d–c–f–a. Na passagem por f, encaixe f–d–e–f.'],
    0, 'a–b–c–a–e–b–d–c–f–d–e–f–a'),
  grafoDaLista04(8, 'Dois quadrados ligados pelos cantos',
    'Em cada canto, conte as duas arestas do quadrado e a ligação com o outro quadrado.',
    ['Cada um dos oito vértices tem grau 3. Com oito ímpares, é impossível usar as doze arestas em uma única trilha.'], 8),
  grafoDaLista04(9, 'Duas letras acima e três abaixo',
    'Compare o grau das letras a e b com o das letras c, d e e.',
    ['a e b têm grau 3. Cada uma das três letras inferiores tem grau 2. A rede admite somente trilha euleriana aberta, com extremos a e b.',
     'Uma construção alterna as partes e cobre as seis arestas usando cada letra inferior como passagem.'],
    2, 'a–c–b–d–a–e–b'),
  grafoDaLista04(10, 'Triângulo com um quarto vértice no interior',
    'O ponto d está ligado aos três cantos do triângulo.',
    ['O desenho representa K₄. Todo vértice tem três vizinhos, inclusive d.',
     'Os quatro graus ímpares impedem tanto a trilha aberta quanto o circuito euleriano.'], 4)
];
