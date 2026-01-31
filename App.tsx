import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Torch from 'react-native-torch';

const App = () => {
  const [isTorchOn, setIsTorchOn] = useState(false);

  const toggleTorch = async () => {
    console.log('Toggle function called');
    try {
      await Torch.switchState(!isTorchOn);
      console.log('Torch state changed to:', !isTorchOn);
      setIsTorchOn(!isTorchOn);
    } catch (error) {
      console.warn('Torch error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Torch is {isTorchOn ? 'ON' : 'OFF'}</Text>

      <TouchableOpacity style={styles.button} onPress={toggleTorch}>
        <Text style={styles.buttonText}>
          {isTorchOn ? 'Turn OFF' : 'Turn ON'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#222',
  },
  text: {
    color: 'white',
    fontSize: 22,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#1e90ff',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default App;

