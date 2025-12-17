import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import ProductItem from '../../components/ProductItem';
import { products } from '../../data/products';

export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cookies & Beyond</Text>
      <Text style={styles.subtitle}>Where cookie maniacs gather</Text>

      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587' }}
        style={styles.shopImage}
        resizeMode="cover"
      />

      <View style={styles.productsRow}>
        {products.map((product: { id: number; name: string; image: string; price: number }) => (
          <ProductItem
            key={product.id}
            name={product.name}
            image={product.image}
            price={product.price}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 20,
    flex: 1,
  },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  subtitle: { fontSize: 16, textAlign: 'center', marginBottom: 10 },
  shopImage: {
    width: '100%',
    height: 200,
    marginBottom: 20,
    marginLeft: -20,
    marginRight: -20,
    backgroundColor: '#d0d0d0',
    alignSelf: 'stretch',
  },
  productsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
