import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  title: string;
  isOpen: boolean;
  onPress?: () => void;
  image?: string;
  subtitle?: string;
  meta?: string;
}

const Cell = ({ title, isOpen, onPress, image, subtitle, meta }: Props) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.row}>
      {!!image && <Image source={{ uri: image }} style={styles.thumb} />}
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        {!!meta && <Text style={styles.meta}>{meta}</Text>}
      </View>
      <View style={[styles.badge, { backgroundColor: isOpen ? '#22c55e' : '#ef4444' }]} />
      <Text style={styles.state}>{isOpen ? 'Open' : 'Closed'}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  badge: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  title: { flex: 1, fontSize: 16 },
  subtitle: { color: '#666', marginTop: 2 },
  meta: { color: '#888', marginTop: 2, fontSize: 12 },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 6,
    marginRight: 10,
    backgroundColor: '#f2f2f2',
  },
  state: { color: '#666' },
});

export default Cell;
