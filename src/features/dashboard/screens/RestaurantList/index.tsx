import { ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useRestaurants } from '../../hooks';
import RestaurantCell from './components/Cell';

const RestaurantList = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const cuisineId = route.params?.cuisineId as string;
  const { restaurants } = useRestaurants({ cuisine: cuisineId });

  return (
    <ScrollView>
      {(restaurants || []).map((item) => (
        <RestaurantCell
          key={item.id}
          title={item.name}
          isOpen={item.isOpen}
          image={item.image}
          subtitle={item.description}
          meta={`${item.deliveryTime || ''}  •  ${item.currency || ''} ${
            item.deliveryCost ?? ''
          }  •  ⭐ ${item.rating ?? ''}`}
          onPress={() => navigation.navigate('Detail', { restaurantId: item.id, cuisineId })}
        />
      ))}
    </ScrollView>
  );
};

export default RestaurantList;
