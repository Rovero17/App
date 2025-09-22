/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Button } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import FullscreenAd, { Ad } from './src/components/FullscreenAd';
import CarouselAd from './src/components/CarouselAd';

const ads: Ad[] = [
  { id: '1', image: 'https://via.placeholder.com/800x1200?text=Ad+1' },
  { id: '2', image: 'https://via.placeholder.com/800x1200?text=Ad+2' },
  { id: '3', image: 'https://via.placeholder.com/800x1200?text=Ad+3' },
];

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [mode, setMode] = useState<'fullscreen' | 'carousel'>('fullscreen');
  const [adIndex, setAdIndex] = useState(0);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        {mode === 'fullscreen' ? (
          <>
            <FullscreenAd ad={ads[adIndex]} />
            <View style={styles.buttonRow}>
              <Button title="Próximo" onPress={() => setAdIndex((adIndex + 1) % ads.length)} />
              <Button title="Carrossel" onPress={() => setMode('carousel')} />
            </View>
          </>
        ) : (
          <>
            <CarouselAd ads={ads} />
            <View style={styles.buttonRow}>
              <Button title="Tela Cheia" onPress={() => setMode('fullscreen')} />
            </View>
          </>
        )}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    backgroundColor: '#222',
  },
});

export default App;
