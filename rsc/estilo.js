
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#090B14',
  },

  conteudo: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  topoInicio: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  marca: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 2,
  },

  marcaDestaque: {
    color: '#8B7CFF',
  },

  fraseTopo: {
    color: '#9296AC',
    fontSize: 13,
    marginTop: 5,
  },

  avatarMini: {
    backgroundColor: '#292344',
    width: 45,
    height: 45,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarMiniTexto: {
    color: '#A99DFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  banner: {
    backgroundColor: '#201A40',
    borderRadius: 24,
    padding: 28,
    marginBottom: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#40336E',
  },

  bannerTag: {
    color: '#A99DFF',
    fontWeight: 'bold',
    letterSpacing: 2,
    fontSize: 12,
  },

  bannerTitulo: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    marginVertical: 15,
  },

  bannerTexto: {
    color: '#B7B4CC',
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 22,
  },

  bannerBotao: {
    backgroundColor: '#8B7CFF',
    padding: 15,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },

  bannerBotaoTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },

  bannerOrb: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    right: -90,
    top: -90,
    backgroundColor: '#30265C',
    pointerEvents: 'none',
  },

  secaoLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
    marginTop: 10,
  },

  tituloSecao: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  legendaSecao: {
    color: '#9296AC',
    fontSize: 13,
  },

  pillSecao: {
    color: '#A99DFF',
    backgroundColor: '#25203F',
    padding: 9,
    borderRadius: 8,
    fontSize: 10,
    fontWeight: 'bold',
  },

  listaHorizontal: {
    paddingBottom: 20,
    gap: 15,
  },

  cardDestaque: {
    width: 230,
    backgroundColor: '#151827',
    borderRadius: 16,
    padding: 10,
  },

  cardJogo: {
    backgroundColor: '#151827',
    borderRadius: 16,
    padding: 10,
    flex: 1,
  },

  imagemWrap: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 12,
  },

  imagemJogo: {
    width: '100%',
    height: 150,
    borderRadius: 12,
  },

  semImagem: {
    height: 150,
    backgroundColor: '#292344',
    justifyContent: 'center',
    alignItems: 'center',
  },

  semImagemTexto: {
    color: '#8B7CFF',
    fontWeight: 'bold',
  },

  botaoFavorito: {
    position: 'absolute',
    right: 8,
    top: 8,
    backgroundColor: '#090B14',
    borderRadius: 20,
    padding: 8,
  },

  iconeFavorito: {
    color: '#C4B5FD',
    fontSize: 22,
  },

  nota: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: '#090B14',
    padding: 6,
    borderRadius: 7,
  },

  notaTexto: {
    color: '#FFD166',
    fontWeight: 'bold',
  },

  nomeJogo: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },

  generoJogo: {
    color: '#9296AC',
    fontSize: 12,
    marginTop: 5,
  },

  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  itemGrade: {
    width: '48%',
    marginBottom: 15,
  },

  cabecalho: {
    marginBottom: 25,
  },

  tituloPagina: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
  },

  subtitulo: {
    color: '#9296AC',
    marginTop: 8,
  },

  buscaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151827',
    borderRadius: 12,
    padding: 10,
    marginBottom: 20,
  },

  lupa: {
    color: '#8B7CFF',
    fontSize: 25,
    marginRight: 10,
  },

  inputBusca: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    minWidth: 0,
    padding: 8,
  },

  buscarBotao: {
    backgroundColor: '#8B7CFF',
    padding: 12,
    borderRadius: 8,
  },

  buscarTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  rotuloFiltro: {
    color: '#9296AC',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  filtrosLinha: {
    gap: 10,
    paddingBottom: 15,
  },

  chip: {
    backgroundColor: '#151827',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },

  chipAtivo: {
    backgroundColor: '#8B7CFF',
  },

  chipTexto: {
    color: '#B7B4CC',
  },

  chipTextoAtivo: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  aplicarBotao: {
    borderWidth: 1,
    borderColor: '#8B7CFF',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 25,
  },

  aplicarTexto: {
    color: '#A99DFF',
    fontWeight: 'bold',
  },

  contadorFavoritos: {
    backgroundColor: '#201A40',
    borderRadius: 18,
    padding: 25,
    marginBottom: 25,
  },

  contadorNumero: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: 'bold',
  },

  contadorTexto: {
    color: '#A99DFF',
    fontWeight: 'bold',
  },

  contadorIcone: {
    position: 'absolute',
    right: 25,
    top: 20,
    color: '#8B7CFF',
    fontSize: 45,
  },

  vazio: {
    alignItems: 'center',
    padding: 30,
  },

  vazioIcone: {
    color: '#8B7CFF',
    fontSize: 60,
  },

  vazioTitulo: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
  },

  vazioTexto: {
    color: '#9296AC',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },

  perfilCard: {
    backgroundColor: '#151827',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
  },

  avatarGrande: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#292344',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarGrandeTexto: {
    color: '#A99DFF',
    fontSize: 40,
    fontWeight: 'bold',
  },

  perfilNome: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 15,
  },

  perfilNivel: {
    color: '#8B7CFF',
    fontSize: 12,
    marginTop: 8,
  },

  perfilStats: {
    flexDirection: 'row',
    marginTop: 25,
    width: '100%',
  },

  stat: {
    flex: 1,
    alignItems: 'center',
  },

  statNumero: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
  },

  statLabel: {
    color: '#9296AC',
    fontSize: 11,
    marginTop: 5,
  },

  statDivisor: {
    width: 1,
    backgroundColor: '#34374A',
  },

  infoCard: {
    backgroundColor: '#151827',
    padding: 22,
    borderRadius: 16,
  },

  infoTitulo: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  infoTexto: {
    color: '#B7B4CC',
    lineHeight: 23,
  },

  infoRodape: {
    color: '#8B7CFF',
    fontSize: 10,
    marginTop: 20,
  },

  navBar: {
    flexDirection: 'row',
    backgroundColor: '#111421',
    borderTopWidth: 1,
    borderTopColor: '#292C40',
    paddingVertical: 12,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
  },

  navIcone: {
    color: '#777B91',
    fontSize: 26,
  },

  navLabel: {
    color: '#777B91',
    fontSize: 12,
    marginTop: 4,
  },

  navAtivo: {
    color: '#A99DFF',
    fontWeight: 'bold',
  },

  navIndicador: {
    backgroundColor: '#8B7CFF',
    width: 20,
    height: 3,
    borderRadius: 3,
    marginTop: 5,
  },

  loader: {
    marginVertical: 30,
  },

  erroBox: {
    backgroundColor: '#402030',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
  },

  erroTexto: {
    color: '#FF9BAF',
    textAlign: 'center',
  },

  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modalCard: {
    backgroundColor: '#151827',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    maxWidth: 700,
    maxHeight: '90%',
  },

  fecharModal: {
    alignSelf: 'flex-end',
    padding: 10,
  },

  fecharTexto: {
    color: '#FFFFFF',
    fontSize: 28,
  },

  capaDetalhe: {
    width: '100%',
    height: 250,
    borderRadius: 15,
  },

  detalheNome: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
  },

  detalheGenero: {
    color: '#9296AC',
    marginTop: 8,
  },

  detalheBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginVertical: 15,
  },

  detalheBadge: {
    color: '#A99DFF',
    backgroundColor: '#292344',
    padding: 10,
    borderRadius: 8,
  },

  descricao: {
    color: '#D1D1E0',
    fontSize: 15,
    lineHeight: 24,
  },

  salvarDetalhe: {
    backgroundColor: '#8B7CFF',
    borderRadius: 12,
    padding: 15,
    marginTop: 25,
    alignItems: 'center',
  },

  salvarDetalheTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

});

export default styles;
