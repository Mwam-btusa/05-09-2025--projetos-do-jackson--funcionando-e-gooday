import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Page() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [hasSelectedCharacter, setHasSelectedCharacter] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkUserAndCharacter = async () => {
      try {
        const selectedCharacter = await AsyncStorage.getItem('selectedCharacter');
        if (selectedCharacter) {
          setHasSelectedCharacter(true);
          router.replace('/home'); // Navega para 'home' se já selecionou um personagem
        }
      } catch (error) {
        console.error('Erro ao verificar seleção de personagem:', error);
      }
    };
    checkUserAndCharacter();
  }, []);

  const handleRegister = async () => {
    if (name.trim() === '' || email.trim() === '') {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    try {
      await AsyncStorage.setItem('userName', name);
      await AsyncStorage.setItem('userEmail', email);
      Alert.alert('Registro', `Nome: ${name}\nEmail: ${email}`);
      router.push('/select-character'); // Navega para a tela de seleção de personagem
    } catch (error) {
      console.error('Erro ao registrar usuário:', error);
      Alert.alert('Erro', 'Não foi possível registrar o usuário.');
    }
  };

  if (hasSelectedCharacter) {
    return null; // ou um splash screen enquanto redireciona
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro de Usuário</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Button title="Registrar" onPress={handleRegister} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
});