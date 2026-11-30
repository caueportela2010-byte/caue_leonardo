

import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Keyboard
} from 'react-native';

import { consultarClima } from './rsc/funcoes';

import styles from './rsc/estilo';

export default function App() {

  const [cidade, setCidade] = useState('');
  const [clima, setClima] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState('');

  async function pesquisar() {

    if (carregando) return;

    Keyboard.dismiss();

    if (!cidade.trim()) {
      setMensagem('Digite o nome de uma cidade.');
      setClima(null);
      return;
    }

    setCarregando(true);
    setMensagem('');
    setClima(null);

    try {

      const dados = await consultarClima(cidade);

      setClima(dados);

    } catch (erro) {

      setMensagem(erro.message);

    } finally {

      setCarregando(false);

    }
  }

  return (

    <ScrollView style={styles.container}>

      <View style={styles.header}>

        <Text style={styles.titulo}>
          Clima Fácil
        </Text>

        <Text style={styles.subtitulo}>
          Consulte o clima da sua cidade
        </Text>

      </View>

      <View style={styles.conteudo}>

        <Text style={styles.label}>
          Nome da cidade
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Ex: São Paulo"
          value={cidade}
          onChangeText={setCidade}
          autoCapitalize="words"
          returnKeyType="search"
          onSubmitEditing={pesquisar}
        />

        <TouchableOpacity
          style={[
            styles.botao,
            carregando && styles.botaoDesabilitado
          ]}
          onPress={pesquisar}
          disabled={carregando}
        >

          {carregando ? (

            <ActivityIndicator color="#FFFFFF" />

          ) : (

            <Text style={styles.textoBotao}>
              Consultar clima
            </Text>

          )}

        </TouchableOpacity>

        {mensagem !== '' && (

          <Text style={styles.mensagem}>
            {mensagem}
          </Text>

        )}

        {clima && (

          <View style={styles.card}>

            <Text style={styles.cidade}>
              {clima.cidade}
            </Text>

            <Text style={styles.pais}>
              {clima.pais}
            </Text>

            <Text style={styles.icone}>
              {clima.icone}
            </Text>

            <Text style={styles.temperatura}>
              {Math.round(clima.temperatura)}°C
            </Text>

            <Text style={styles.condicao}>
              {clima.condicao}
            </Text>

            <View style={styles.linha} />

            <Text style={styles.informacao}>
              Sensação térmica: {Math.round(clima.sensacao)}°C
            </Text>

            <Text style={styles.informacao}>
              Umidade: {clima.umidade}%
            </Text>

            <Text style={styles.informacao}>
              Velocidade do vento: {clima.vento} km/h
            </Text>

          </View>

        )}

      </View>

    </ScrollView>

  );
}
