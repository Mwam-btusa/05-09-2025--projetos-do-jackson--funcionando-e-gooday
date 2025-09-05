import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

export default function SelectCharacterScreen() {
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const characters = [
    { name: 'Luke Skywalker', emoji: '🧑' },
    { name: 'Darth Vader', emoji: '🤖' },
    { name: 'Yoda', emoji: '🐸' },
    { name: 'Stormtrooper', emoji: '🪖' }
  ];

  const handleSelectCharacter = async (characterName) => {
    setIsSaving(true);
    try {
      await AsyncStorage.setItem('selectedCharacter', characterName);
      Alert.alert('Personagem Selecionado!', `Você escolheu ${characterName}!`);
      router.replace('/home');
    } catch (error) {
      console.error('Erro ao salvar a seleção do personagem:', error);
      Alert.alert('Erro', 'Não foi possível salvar a sua escolha.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escolha seu Personagem</Text>
      <Text style={styles.subtitle}>Sua jornada começa agora!</Text>
      <View style={styles.charactersContainer}>
        {characters.map(character => (
          <Pressable
            key={character.name}
            onPress={() => handleSelectCharacter(character.name)}
            disabled={isSaving}
            style={({ pressed }) => [
              styles.characterButton,
              { opacity: pressed || isSaving ? 0.7 : 1 }
            ]}
          >
            <Text style={styles.characterEmoji}>{character.emoji}</Text>
            <Text style={styles.characterName}>{character.name}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 40,
    color: '#666',
  },
  charactersContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15,
  },
  characterButton: {
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: '45%', // Ajuste para 2 colunas
    maxWidth: 150,
  },
  characterEmoji: {
    fontSize: 50,
  },
  characterName: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});