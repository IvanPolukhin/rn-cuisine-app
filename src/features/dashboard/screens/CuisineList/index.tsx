import { ScrollView, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCuisines } from '../../hooks';
import { CuisineDto } from '../../services/api/fetchCuisines/types';
import CuisineCell from './components/Cell';
import { useEffect } from 'react';

const CuisineList = () => {
  const { cuisines, error, fetch } = useCuisines();
  const navigation = useNavigation<any>();

  useEffect(() => {
    fetch();
  }, [fetch]);

  return (
    <ScrollView>
      {!!error && (
        <View style={{ padding: 16 }}>
          <Text style={{ color: 'red' }}>Error: {error.message}</Text>
        </View>
      )}
      {cuisines.length === 0 && (
        <View style={{ padding: 16 }}>
          <Text>No cuisines found.</Text>
        </View>
      )}
      {cuisines.map((item: CuisineDto) => (
        <CuisineCell
          key={item.id}
          title={item.name}
          image={item.image}
          onPress={() => navigation.navigate('Restaurants', { cuisineId: item.id })}
        />
      ))}
    </ScrollView>
  );
};

export default CuisineList;
