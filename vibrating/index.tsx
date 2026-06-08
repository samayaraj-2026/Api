import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Vibration,
} from 'react-native';

const VibratingApi = () => {
  const [message, setMessage] = useState('');

  const verifyOTP = () => {
    setMessage('Invalid OTP');

    // Vibrate for 1000ms
    Vibration.vibrate(1000);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={verifyOTP}
      >
        <Text style={styles.buttonText}>
          Verify OTP
        </Text>
      </TouchableOpacity>

      <Text style={styles.message}>
        {message}
      </Text>
    </View>
  );
};


const styles = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  button: {
    backgroundColor: 'red',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
  },

  message: {
    marginTop: 20,
    fontSize: 18,
    color: 'red',
},
});

export default VibratingApi;