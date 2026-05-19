import { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import Logo from '../../assets/images/ibge.jpg';

export default function Pesquisa() {

  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [localidade, setLocalidade] = useState('');
  const [qtdCasa, setQtdCasa] = useState('');

  function Cadastrar() {
    console.log('Dados da Pesquisa');
    console.log({
      nome,
      idade,
      localidade,
      qtdCasa
    });
  }

  return (
    <ScrollView style={estilos.container}>

      <Image
        source={Logo}
        style={estilos.logo}
        resizeMode="contain"
      />

      <View style={estilos.form}>

        <Text style={estilos.titulo}>Pesquisa</Text>

        <Text style={estilos.label}>Nome</Text>
        <TextInput
          style={estilos.input}
          placeholder="Seu nome"
          value={nome}
          onChangeText={setNome}
        />

        <Text style={estilos.label}>Idade</Text>
        <TextInput
          style={estilos.input}
          placeholder="30"
          keyboardType="numeric"
          value={idade}
          onChangeText={setIdade}
        />

        <Text style={estilos.label}>Localidade</Text>
        <TextInput
          style={estilos.input}
          placeholder="Mirandópolis"
          value={localidade}
          onChangeText={setLocalidade}
        />

        <Text style={estilos.label}>
          Quantas pessoas vivem na sua casa?
        </Text>
        <TextInput
          style={estilos.input}
          placeholder="20"
          keyboardType="numeric"
          value={qtdCasa}
          onChangeText={setQtdCasa}
        />

        <TouchableOpacity
          style={estilos.botao}
          onPress={Cadastrar}
        >
          <Text style={estilos.textoBotao}>
            Cadastrar
          </Text>
        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}

const estilos = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#3F3650',
  },

  logo: {
    width: '100%',
    height: 320,
    marginTop: 20,
  },

  form: {
    backgroundColor: '#FDFDFD',
    marginTop: -40,
    borderTopLeftRadius: 45,
    borderTopRightRadius: 45,
    padding: 30,
    minHeight: '100%',
  },

  titulo: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#2D2D2D',
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 15,
    marginBottom: 8,
    color: '#2F2F2F',
  },

  input: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E6E6E6',
  },

  botao: {
    backgroundColor: '#1E73BE',
    marginTop: 30,
    padding: 18,
    borderRadius: 20,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  }

});