
const CHAVE_RAWG = process.env.EXPO_PUBLIC_RAWG_API_KEY;
const BASE_URL = 'https://api.rawg.io/api';

const termosBloqueados = [
  'hentai',
  'nsfw',
  'adult',
  'nudity',
  'sexual',
  'erotic',
  'porn',
  'xxx',
  '18+',
  'explicit',
  'uncensored',
  'ecchi'
];

function jogoPermitido(jogo) {
  const conteudo = [
    jogo.name,
    jogo.slug,
    ...(jogo.tags || []).map(tag => tag.name),
    ...(jogo.tags || []).map(tag => tag.slug),
    ...(jogo.genres || []).map(genero => genero.name)
  ].join(' ').toLowerCase();

  const classificacao = jogo.esrb_rating?.slug;

  return (
    !termosBloqueados.some(termo =>
      conteudo.includes(termo)
    ) &&
    classificacao !== 'adults-only'
  );
}

async function requisicao(endpoint, parametros = {}) {
  const query = new URLSearchParams({
    key: CHAVE_RAWG,
    ...parametros
  }).toString();

  const resposta = await fetch(
    `${BASE_URL}/${endpoint}?${query}`
  );

  if (!resposta.ok) {
    throw new Error(`Erro na API: ${resposta.status}`);
  }

  return await resposta.json();
}

export async function listarJogos(parametros = {}) {
  const dados = await requisicao('games', {
    ...parametros,
    exclude_additions: true,
    exclude_nsfw: true
  });

  return (dados.results || []).filter(jogoPermitido);
}

export async function buscarJogos(nome, parametros = {}) {
  return listarJogos({
    search: nome,
    page_size: 20,
    ...parametros
  });
}

export async function buscarGeneros() {
  const dados = await requisicao('genres');

  return (dados.results || []).filter(genero =>
    !termosBloqueados.some(termo =>
      genero.name.toLowerCase().includes(termo)
    )
  );
}

export async function consultarJogo(id) {
  const jogo = await requisicao(`games/${id}`);

  if (!jogoPermitido(jogo)) {
    throw new Error('Conteúdo indisponível.');
  }

  return jogo;
}