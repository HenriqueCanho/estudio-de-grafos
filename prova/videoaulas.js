const aulasEmVideo = [
  ['01-fundamentos', 'Fundamentos de grafos', 'Vértices, graus, matriz de adjacência e índice de Wiener.', 'Aula 01'],
  ['02-malgrange', 'Malgrange e componentes', 'Fechos direto e inverso e as companhias teatrais da prova.', 'Aula 01'],
  ['03-buscas-dijkstra', 'Buscas e Dijkstra', 'Busca em largura, profundidade e o caminho entre os setores.', 'Aula 02'],
  ['04-floyd', 'Floyd–Warshall', 'Como atualizar a matriz para encontrar distâncias entre todos os pares.', 'Aula 02'],
  ['05-arvore', 'Árvore geradora, Prim e Kruskal', 'Como conectar a rede e resolver a questão das ilhas.', 'Aula 03'],
  ['06-euler', 'Euler e Hierholzer', 'Graus, circuitos e o problema do carteiro chinês.', 'Aula 04']
];

const secaoVideos = document.createElement('section');
secaoVideos.className = 'etapa secao-videos';
secaoVideos.id = 'videoaulas-p1';
secaoVideos.innerHTML = '<p class="tag">Assista e acompanhe os slides</p><h2>Videoaulas da P1</h2>' +
  '<p>As aulas seguem a ordem da revisão. A narração usa voz sintetizada em português e cada vídeo tem legendas opcionais.</p>' +
  '<div class="videos-p1">' + aulasEmVideo.map(([id, titulo, descricao, aula]) =>
    '<article class="video-p1"><div class="video-p1-cabecalho"><span>' + aula + '</span><h3>' + titulo + '</h3><p>' + descricao + '</p></div>' +
    '<video controls preload="none" playsinline aria-label="Videoaula ' + titulo + '"><source src="/media/prova/' + id + '/aula.mp4" type="video/mp4">' +
    '<track kind="captions" src="/media/prova/' + id + '/legendas.vtt" srclang="pt-BR" label="Português"></video></article>'
  ).join('') + '</div>';
document.querySelector('#conteudo').prepend(secaoVideos);
document.querySelector('#menu').insertAdjacentHTML('afterbegin', '<a href="#videoaulas-p1">▶ Videoaulas da P1</a>');
