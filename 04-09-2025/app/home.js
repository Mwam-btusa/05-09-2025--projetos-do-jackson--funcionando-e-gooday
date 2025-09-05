import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const [userName, setUserName] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState('');
  const router = useRouter();

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const name = await AsyncStorage.getItem('userName');
        const character = await AsyncStorage.getItem('selectedCharacter');
        if (name) setUserName(name);
        if (character) setSelectedCharacter(character);
      } catch (error) {
        console.error('Erro ao carregar dados do usuário:', error);
      }
    };
    loadUserData();
  }, []);

  const handleReset = async () => {
    try {
      await AsyncStorage.clear();
      router.replace('/'); // Volta para a tela de registro
    } catch (error) {
      console.error('Erro ao resetar dados:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao Star Wars App!</Text>
      {userName && <Text style={styles.greeting}>Olá, {userName}!</Text>}
      {selectedCharacter && <Text style={styles.info}>Você escolheu: {selectedCharacter}</Text>}
      <Button title="Resetar Dados" onPress={handleReset} />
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
    textAlign: 'center',
  },
  greeting: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'center',
  },
  info: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
  },
});