import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import CounterApp from './CounterApp';
import ColorChangerApp from './ColorChangeApp';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('menu');

  if (currentScreen === 'counter') {
    return (
      <View style={{ flex: 1 }}>
        <CounterApp />
        <View style={styles.backButton}>
          <Button title="Back to Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
      </View>
    );
  }

  if (currentScreen === 'colorChange') {
    return (
      <View style={{ flex: 1 }}>
        <ColorChangerApp />
        <View style={styles.backButton}>
          <Button title="Back to Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.menu}>
      <View style={styles.buttonRow}>
        <View style={styles.buttonContainer}>
          <Button title="Counter App" onPress={() => setCurrentScreen('counter')} />
        </View>
        <View style={styles.buttonContainer}>
          <Button title="Color Change" onPress={() => setCurrentScreen('colorChange')} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },
  buttonContainer: {
    flex: 1,
    marginHorizontal: 5,
  },
  backButton: {
    padding: 10,
    backgroundColor: '#ddd',
  },
});