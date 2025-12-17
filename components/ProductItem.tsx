import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

type Props = {
  name: string;
  image: string;
  price: number;
};

const ProductItem = ({ name, image, price }: Props) => {
  return (
    <View style={styles.productCard}>
      <Image source={{ uri: image }} style={styles.productImage} />
      <Text style={styles.productName}>{name}</Text>
      <Text style={styles.productPrice}>Price: ${price}</Text>
    </View>
  );
};

export default ProductItem;

const styles = StyleSheet.create({
  productCard: {
    width: 150,
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 10,
  },
  productImage: { width: 100, height: 100, borderRadius: 10 },
  productName: { fontWeight: 'bold', marginTop: 8 },
  productPrice: { color: 'gray', marginTop: 4 },
});
