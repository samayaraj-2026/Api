import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Share,
  StyleSheet,
  Alert,
} from 'react-native';

const ShareApi = () => {

  const shareProduct = async () => {
    try {
      const result = await Share.share({
        message:
          '🔥 Check out this amazing Wireless Headphone!\n\nhttps://myshop.com/product/headphone',

        title: 'Wireless Headphone',
      });

      if (result.action === Share.sharedAction) {
        Alert.alert(
          'Success',
          'Product shared successfully'
        );
      }
    } catch (error) {
      Alert.alert(
        'Error',
        'Something went wrong'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.productName}>
        Wireless Headphone
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={shareProduct}
      >
        <Text style={styles.buttonText}>
          Share Product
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
  },

  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});


        export default ShareApi;