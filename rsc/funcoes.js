
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = '@pixelhub_favoritos';

export async function carregarFavoritos() {
  const dados = await AsyncStorage.getItem(CHAVE);
  return dados ? JSON.parse(dados) : [];
}

export async function alternarFavorito(favoritos, jogo) {
  const existe = favoritos.some(
    item => String(item.id) === String(jogo.id)
  );

  const atualizados = existe
    ? favoritos.filter(
        item => String(item.id) !== String(jogo.id)
      )
    : [...favoritos, jogo];

  await AsyncStorage.setItem(
    CHAVE,
    JSON.stringify(atualizados)
  );

  return atualizados;
}
