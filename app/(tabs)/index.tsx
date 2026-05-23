import { Image } from 'expo-image';
import { View, Platform, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { Button } from '@react-navigation/elements';

export default function HomeScreen() {
  const API = 'https://rae-api.com/api';
  const RANDOM_WORD_URL = `${API}/random`;
  const WORD_URL = `${API}/words`;

  async function _callNewWord() {
    const res = await fetch(RANDOM_WORD_URL);
    const word = await res.json();
    await _seekMeaning(word.data.word);
    
  }

  async function _seekMeaning(word: String) {
    const res = await fetch(`${WORD_URL}/${word}`);
    const newWord = await res.json();
    console.log(newWord); 
  }

  return(
    <View style={styles.view}>
      <TouchableOpacity style={styles.btn} onPress={async ()=> await _callNewWord()}>
        <Text style={styles.btnText}>New word</Text>
      </TouchableOpacity>


    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    height: "100%",
    backgroundColor: "#FFF",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  btn: {
    width: 200,
    height: 60,
    backgroundColor: '#55AAEE',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnText: {
    fontWeight: '700',
    fontSize: 22
  }
});
