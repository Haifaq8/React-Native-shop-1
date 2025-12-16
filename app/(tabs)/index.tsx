import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cookies & Beyond</Text>
      <Text style={styles.subtitle}>Where cookie maniacs gather</Text>
      <Image
        source={{
         uri: 'https://png.pngtree.com/background/20230923/original/pngtree-chocolate-cookies-with-mint-leaves-mint-indulgence-homemade-photo-picture-image_5185764.jpg' 
        }}
        style={styles.image}
        contentFit="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  image: {
    width: 300,
    height: 200,
    borderRadius: 10,
  },
});
