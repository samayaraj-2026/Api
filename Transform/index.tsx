import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const TransformApi = () => {
  const [selected, setSelected] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => setSelected(!selected)}
      >
        <View
          style={[
            styles.productCard,

            selected && {
              transform: [
                { scale: 1.2 },
                { rotate: '10deg' },
                { translateY: -20 },
              ],
            },
          ]}
        >
          <Text style={styles.text}>
            Product
          </Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.info}>
        Tap Product Card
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

  productCard: {
    width: 150,
    height: 150,
    backgroundColor: 'tomato',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },

  text: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },

  info: {
    marginTop: 50,
    fontSize: 18,
  },
});


    export default TransformApi;