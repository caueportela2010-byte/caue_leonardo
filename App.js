import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator, FlatList, Image, Modal, SafeAreaView, ScrollView,
  StatusBar, Text, TextInput, TouchableOpacity, View, RefreshControl,
} from 'react-native';
import { buscarJogos, listarJogos, buscarGeneros, consultarJogo } from './rsc/api';
import { carregarFavoritos, alternarFavorito } from './rsc/funcoes';
import styles from './rsc/estilo';

const ABAS = [
  { id: 'inicio', label: 'Início', icon: '⌂' },
  { id: 'explorar', label: 'Explorar', icon: '⌕' },
  { id: 'favoritos', label: 'Salvos', icon: '♡' },
  { id: 'perfil', label: 'Perfil', icon: '◉' },
];

function textoGeneros(jogo) {
  return jogo?.genres?.length ? jogo.genres.map((item) => item.name).slice(0, 2).join(' · ') : 'Gênero não informado';
}

function CartaoJogo({ jogo, favorito, onFavorito, onPress, destaque = false }) {
  return (
    <TouchableOpacity activeOpacity={0.88} style={destaque ? styles.cardDestaque : styles.cardJogo} onPress={onPress}>
      <View style={styles.imagemWrap}>
        {jogo.background_image ? <Image source={{ uri: jogo.background_image }} style={styles.imagemJogo} /> : <View style={styles.semImagem}><Text style={styles.semImagemTexto}>PIXEL</Text></View>}
        <TouchableOpacity style={styles.botaoFavorito} onPress={onFavorito}><Text style={styles.iconeFavorito}>{favorito ? '♥' : '♡'}</Text></TouchableOpacity>
        {!!jogo.rating && <View style={styles.nota}><Text style={styles.notaTexto}>★ {Number(jogo.rating).toFixed(1)}</Text></View>}
      </View>
      <Text numberOfLines={1} style={styles.nomeJogo}>{jogo.name}</Text>
      <Text numberOfLines={1} style={styles.generoJogo}>{textoGeneros(jogo)}</Text>
    </TouchableOpacity>
  );
}

function Cabecalho({ titulo, subtitulo }) {
  return <View style={styles.cabecalho}><Text style={styles.marca}>PIXEL<Text style={styles.marcaDestaque}>HUB</Text></Text><Text style={styles.tituloPagina}>{titulo}</Text>{!!subtitulo && <Text style={styles.subtitulo}>{subtitulo}</Text>}</View>;
}

export default function App() {
  const [aba, setAba] = useState('inicio');
  const [jogos, setJogos] = useState([]);
  const [generos, setGeneros] = useState([]);
  const [generoSelecionado, setGeneroSelecionado] = useState(null);
  const [favoritos, setFavoritos] = useState([]);
  const [pesquisa, setPesquisa] = useState('');
  const [jogoSelecionado, setJogoSelecionado] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState('');

  const idsFavoritos = useMemo(() => new Set(favoritos.map((item) => String(item.id))), [favoritos]);

  const carregarInicio = useCallback(async () => {
    try {
      setErro('');
      const [lista, listaGeneros, salvos] = await Promise.all([listarJogos({ page_size: 18, ordering: '-rating' }), buscarGeneros(), carregarFavoritos()]);
      setJogos(lista);
      setGeneros(listaGeneros);
      setFavoritos(salvos);
    } catch (e) {
      setErro(e.message || 'Não foi possível carregar os jogos.');
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  useEffect(() => { carregarInicio(); }, [carregarInicio]);

  async function pesquisarJogos() {
    if (!pesquisa.trim() && !generoSelecionado) {
      setAba('inicio');
      return;
    }
    setCarregando(true);
    setErro('');
    try {
      const resultado = await buscarJogos(pesquisa, generoSelecionado ? { genres: generoSelecionado } : {});
      setJogos(resultado);
    } catch (e) {
      setErro(e.message || 'Erro ao pesquisar.');
      setJogos([]);
    } finally { setCarregando(false); }
  }

  async function abrirDetalhes(jogo) {
    setJogoSelecionado({ ...jogo, carregandoDetalhes: true });
    try {
      const detalhes = await consultarJogo(jogo.id);
      setJogoSelecionado(detalhes);
    } catch (e) {
      setJogoSelecionado({ ...jogo, erroDetalhes: e.message });
    }
  }

  async function mudarFavorito(jogo) {
    try {
      const atualizados = await alternarFavorito(favoritos, jogo);
      setFavoritos(atualizados);
    } catch (e) { setErro(e.message); }
  }

  function selecionarAba(id) {
    setAba(id);
    setErro('');
    if (id === 'inicio') { setPesquisa(''); setGeneroSelecionado(null); carregarInicio(); }
  }

  const listaExibida = aba === 'favoritos' ? favoritos : jogos;
  const destaques = jogos.slice(0, 6);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#090B14" />
      <View style={styles.conteudo}>
        {aba === 'inicio' && (
          <ScrollView showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={atualizando} onRefresh={() => { setAtualizando(true); carregarInicio(); }} tintColor="#8B7CFF" />}>
            <View style={styles.topoInicio}>
              <View><Text style={styles.marca}>PIXEL<Text style={styles.marcaDestaque}>HUB</Text></Text><Text style={styles.fraseTopo}>Seu próximo jogo favorito começa aqui.</Text></View>
              <View style={styles.avatarMini}><Text style={styles.avatarMiniTexto}>P</Text></View>
            </View>
            <View style={styles.banner}>
              <Text style={styles.bannerTag}>CENTRAL DOS GAMES</Text>
              <Text style={styles.bannerTitulo}>Explore. Descubra. Jogue.</Text>
              <Text style={styles.bannerTexto}>Encontre jogos, conheça novidades e monte sua coleção.</Text>
              <TouchableOpacity style={styles.bannerBotao} onPress={() => setAba('explorar')}><Text style={styles.bannerBotaoTexto}>EXPLORAR JOGOS  ›</Text></TouchableOpacity>
              <View style={styles.bannerOrb} />
            </View>
            <View style={styles.secaoLinha}><View><Text style={styles.tituloSecao}>Em destaque</Text><Text style={styles.legendaSecao}>Os jogos que merecem sua atenção</Text></View><Text style={styles.pillSecao}>TOP GAMES</Text></View>
            {carregando && jogos.length === 0 ? <ActivityIndicator size="large" color="#8B7CFF" style={styles.loader} /> : <FlatList data={destaques} horizontal showsHorizontalScrollIndicator={false} keyExtractor={(item) => String(item.id)} contentContainerStyle={styles.listaHorizontal} renderItem={({ item }) => <CartaoJogo jogo={item} destaque favorito={idsFavoritos.has(String(item.id))} onFavorito={() => mudarFavorito(item)} onPress={() => abrirDetalhes(item)} />} />}
            <View style={styles.secaoLinha}><View><Text style={styles.tituloSecao}>Descubra mais</Text><Text style={styles.legendaSecao}>Uma seleção para sua próxima aventura</Text></View></View>
            <View style={styles.grade}>{jogos.slice(6, 18).map((item) => <View key={item.id} style={styles.itemGrade}><CartaoJogo jogo={item} favorito={idsFavoritos.has(String(item.id))} onFavorito={() => mudarFavorito(item)} onPress={() => abrirDetalhes(item)} /></View>)}</View>
          </ScrollView>
        )}

        {aba === 'explorar' && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Cabecalho titulo="Explorar jogos" subtitulo="Pesquise seu próximo universo favorito." />
            <View style={styles.buscaBox}><Text style={styles.lupa}>⌕</Text><TextInput value={pesquisa} onChangeText={setPesquisa} onSubmitEditing={pesquisarJogos} placeholder="Nome do jogo..." placeholderTextColor="#777B91" style={styles.inputBusca} returnKeyType="search" /><TouchableOpacity onPress={pesquisarJogos} style={styles.buscarBotao}><Text style={styles.buscarTexto}>Buscar</Text></TouchableOpacity></View>
            <Text style={styles.rotuloFiltro}>FILTRAR POR GÊNERO</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtrosLinha}>
              <TouchableOpacity style={[styles.chip, !generoSelecionado && styles.chipAtivo]} onPress={() => setGeneroSelecionado(null)}><Text style={[styles.chipTexto, !generoSelecionado && styles.chipTextoAtivo]}>Todos</Text></TouchableOpacity>
              {generos.slice(0, 14).map((g) => <TouchableOpacity key={g.id} style={[styles.chip, generoSelecionado === g.slug && styles.chipAtivo]} onPress={() => setGeneroSelecionado(g.slug)}><Text style={[styles.chipTexto, generoSelecionado === g.slug && styles.chipTextoAtivo]}>{g.name}</Text></TouchableOpacity>)}
            </ScrollView>
            <TouchableOpacity style={styles.aplicarBotao} onPress={pesquisarJogos}><Text style={styles.aplicarTexto}>Aplicar filtros</Text></TouchableOpacity>
            <Text style={styles.tituloSecao}>{pesquisa || generoSelecionado ? 'Resultados da pesquisa' : 'Jogos populares'}</Text>
            {carregando ? <ActivityIndicator size="large" color="#8B7CFF" style={styles.loader} /> : <View style={styles.grade}>{jogos.map((item) => <View key={item.id} style={styles.itemGrade}><CartaoJogo jogo={item} favorito={idsFavoritos.has(String(item.id))} onFavorito={() => mudarFavorito(item)} onPress={() => abrirDetalhes(item)} /></View>)}</View>}
          </ScrollView>
        )}

        {aba === 'favoritos' && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Cabecalho titulo="Minha coleção" subtitulo="Seus jogos guardados em um só lugar." />
            <View style={styles.contadorFavoritos}><Text style={styles.contadorNumero}>{favoritos.length}</Text><Text style={styles.contadorTexto}>JOGOS SALVOS</Text><Text style={styles.contadorIcone}>♡</Text></View>
            {favoritos.length === 0 ? <View style={styles.vazio}><Text style={styles.vazioIcone}>♡</Text><Text style={styles.vazioTitulo}>Sua coleção está vazia</Text><Text style={styles.vazioTexto}>Explore os jogos e toque no coração para guardar seus favoritos.</Text><TouchableOpacity style={styles.bannerBotao} onPress={() => setAba('explorar')}><Text style={styles.bannerBotaoTexto}>ENCONTRAR JOGOS</Text></TouchableOpacity></View> : <View style={styles.grade}>{favoritos.map((item) => <View key={item.id} style={styles.itemGrade}><CartaoJogo jogo={item} favorito onFavorito={() => mudarFavorito(item)} onPress={() => abrirDetalhes(item)} /></View>)}</View>}
          </ScrollView>
        )}

        {aba === 'perfil' && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Cabecalho titulo="Meu perfil" subtitulo="Seu espaço dentro do Pixel Hub." />
            <View style={styles.perfilCard}><View style={styles.avatarGrande}><Text style={styles.avatarGrandeTexto}>P</Text></View><Text style={styles.perfilNome}>Player</Text><Text style={styles.perfilNivel}>MEMBRO PIXEL HUB</Text><View style={styles.perfilStats}><View style={styles.stat}><Text style={styles.statNumero}>{favoritos.length}</Text><Text style={styles.statLabel}>FAVORITOS</Text></View><View style={styles.statDivisor} /><View style={styles.stat}><Text style={styles.statNumero}>{jogos.length}</Text><Text style={styles.statLabel}>JOGOS EXIBIDOS</Text></View></View></View>
            <View style={styles.infoCard}><Text style={styles.infoTitulo}>Sobre o aplicativo</Text><Text style={styles.infoTexto}>O Pixel Hub é um catálogo de jogos conectado à API RAWG. Aqui você pode pesquisar títulos, consultar informações e salvar seus jogos favoritos no próprio dispositivo.</Text><Text style={styles.infoRodape}>DADOS DE JOGOS: RAWG VIDEO GAMES DATABASE</Text></View>
          </ScrollView>
        )}

        {!!erro && <TouchableOpacity style={styles.erroBox} onPress={() => setErro('')}><Text style={styles.erroTexto}>{erro}  ×</Text></TouchableOpacity>}
      </View>

      <View style={styles.navBar}>{ABAS.map((item) => <TouchableOpacity key={item.id} style={styles.navItem} onPress={() => selecionarAba(item.id)}><Text style={[styles.navIcone, aba === item.id && styles.navAtivo]}>{item.icon}</Text><Text style={[styles.navLabel, aba === item.id && styles.navAtivo]}>{item.label}</Text>{aba === item.id && <View style={styles.navIndicador} />}</TouchableOpacity>)}</View>

      <Modal visible={!!jogoSelecionado} animationType="slide" transparent onRequestClose={() => setJogoSelecionado(null)}>
        <View style={styles.modalFundo}><View style={styles.modalCard}><TouchableOpacity style={styles.fecharModal} onPress={() => setJogoSelecionado(null)}><Text style={styles.fecharTexto}>×</Text></TouchableOpacity>
          <ScrollView showsVerticalScrollIndicator={false}>
            {jogoSelecionado?.background_image && <Image source={{ uri: jogoSelecionado.background_image }} style={styles.capaDetalhe} />}
            <Text style={styles.detalheNome}>{jogoSelecionado?.name}</Text>
            <Text style={styles.detalheGenero}>{textoGeneros(jogoSelecionado)}</Text>
            <View style={styles.detalheBadges}><Text style={styles.detalheBadge}>★ {jogoSelecionado?.rating ? Number(jogoSelecionado.rating).toFixed(1) : 'N/A'}</Text><Text style={styles.detalheBadge}> {jogoSelecionado?.released || 'Lançamento N/D'}</Text></View>
            {jogoSelecionado?.carregandoDetalhes ? <ActivityIndicator color="#8B7CFF" style={styles.loader} /> : <Text style={styles.descricao}>{jogoSelecionado?.description_raw || jogoSelecionado?.erroDetalhes || 'Descrição não disponível para este jogo.'}</Text>}
            <TouchableOpacity style={styles.salvarDetalhe} onPress={() => mudarFavorito(jogoSelecionado)}><Text style={styles.salvarDetalheTexto}>{idsFavoritos.has(String(jogoSelecionado?.id)) ? '♥  Remover dos favoritos' : '♡  Salvar nos favoritos'}</Text></TouchableOpacity>
          </ScrollView>
        </View></View>
      </Modal>
    </SafeAreaView>
  );
}
