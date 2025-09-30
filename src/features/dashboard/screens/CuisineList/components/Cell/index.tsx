import React from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  title: string;
  image?: string;
  onPress?: () => void;
}

const Cell = ({ title, image, onPress }: Props) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <ImageBackground source={image ? { uri: image } : undefined} style={styles.bg}>
        <View style={styles.overlay} />
        <Text style={styles.title}>{title}</Text>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { height: 140, margin: 12, borderRadius: 12, overflow: 'hidden' },
  bg: { flex: 1, justifyContent: 'flex-end' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  title: { color: '#fff', fontSize: 20, fontWeight: '600', padding: 12 },
});

export default Cell;
