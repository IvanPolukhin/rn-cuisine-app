import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useAppSelector } from '../../../../store';

const RestaurantDetail = () => {
  const route = useRoute<any>();
  const { restaurantId, cuisineId } = route.params as {
    restaurantId: string;
    cuisineId: string;
  };
  const restaurant = useAppSelector((state) =>
    (state as any).cuisines.byId?.[cuisineId]?.restaurants?.find((r: any) => r.id === restaurantId)
  );

  if (!restaurant) return <View />;

  return (
    <View style={styles.container}>
      {!!restaurant.image && <Image source={{ uri: restaurant.image }} style={styles.cover} />}
      <Text style={styles.title}>{restaurant.name}</Text>
      {!!restaurant.description && <Text style={styles.desc}>{restaurant.description}</Text>}
      <View style={styles.row}>
        <Badge
          color={restaurant.isOpen ? '#22c55e' : '#ef4444'}
          text={restaurant.isOpen ? 'Open' : 'Closed'}
        />
        {!!restaurant.deliveryTime && <Badge text={restaurant.deliveryTime} />}
        {restaurant.currency != null && restaurant.deliveryCost != null && (
          <Badge text={`${restaurant.currency} ${restaurant.deliveryCost}`} />
        )}
      </View>
      <View style={styles.row}>
        {restaurant.rating != null && <Badge text={`⭐ ${restaurant.rating}`} />}
        {restaurant.minOrder != null && <Badge text={`Min ${restaurant.minOrder}`} />}
        {!!restaurant.speciality && <Badge text={restaurant.speciality} />}
      </View>
    </View>
  );
};

export default RestaurantDetail;

const Badge = ({ text, color }: { text: string; color?: string }) => (
  <View style={[styles.badge, color ? { backgroundColor: color } : null]}>
    <Text style={styles.badgeText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { padding: 16 },
  cover: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#f2f2f2',
  },
  title: { fontSize: 22, fontWeight: '700' },
  desc: { marginTop: 8, color: '#444' },
  row: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#eee',
    borderRadius: 999,
    marginRight: 8,
    marginBottom: 8,
  },
  badgeText: { color: '#333' },
});
