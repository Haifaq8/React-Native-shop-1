import { Image } from 'expo-image';
import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { products } from '../../data/products';

const { width } = Dimensions.get('window');

type Product = {
  id: number;
  name: string;
  image: string;
  price: number;
};

export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cookies & Beyond</Text>
      <Text style={styles.subtitle}>Where cookie maniacs gather</Text>

      {/* ✅ صورة المخبز */}
      <Image
        source={{ 
          uri: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=400&fit=crop' 
        }}
        style={styles.shopImage}
        contentFit="cover"
        transition={200}
        cachePolicy="memory-disk"
        onError={(error) => {
          console.log('Image load error:', error);
        }}
      />



      {/* ✅ المنتجات */}
      <View style={styles.productsRow}>
        {products.map((product: Product) => (
          <View key={product.id} style={styles.productCard}>
            <Image source={{ uri: product.image }} style={styles.productImage} contentFit="cover" />
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productPrice}>Price: ${product.price}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  subtitle: { fontSize: 16, textAlign: 'center', marginBottom: 10 },
  shopImage: {
    width: width - 40, // عرض الشاشة ناقص padding
    height: 200,
    marginBottom: 20,
    borderRadius: 10,
    backgroundColor: '#e0e0e0',
    overflow: 'hidden',
    alignSelf: 'center',
  },
  productsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  productImage: { width: 100, height: 100, borderRadius: 10 },
  productName: { fontWeight: 'bold', marginTop: 8 },
  productPrice: { color: 'gray', marginTop: 4 },
});
