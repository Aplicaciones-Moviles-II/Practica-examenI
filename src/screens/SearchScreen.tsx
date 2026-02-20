import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { searchPlaces } from '../services/apiService';
import { setPlaces, setLoading, setError } from '../redux/placesSlice';
import { RootState } from '../redux/store';

const SearchScreen = ({ navigation }: any) => {
  const [location, setLocation] = useState('Barcelona');
  const [category, setCategory] = useState('attraction');
  const [keyword, setKeyword] = useState('');

  const dispatch = useDispatch();
  const { places, loading } = useSelector((state: RootState) => state.places);

  const handleSearch = async () => {
    dispatch(setLoading(true));
    try {
      const results = await searchPlaces({
        location,
        category,
        keyword,
      });
      dispatch(setPlaces(results));
    } catch (error: any) {
      dispatch(setError(error.message));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buscar Lugares Turísticos</Text>

      <TextInput
        style={styles.input}
        placeholder="Ubicación (ej: Barcelona)"
        value={location}
        onChangeText={setLocation}
      />

      <TextInput
        style={styles.input}
        placeholder="Categoría (attraction, restaurant, poi)"
        value={category}
        onChangeText={setCategory}
      />

      <TextInput
        style={styles.input}
        placeholder="Palabra clave (opcional)"
        value={keyword}
        onChangeText={setKeyword}
      />

      <TouchableOpacity style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#2E75B6" />
      ) : (
        <FlatList
          data={places}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.placeCard}
              onPress={() => navigation.navigate('Details', { place: item })}
            >
              <Text style={styles.placeName}>{item.name}</Text>
              <Text style={styles.placeAddress}>{item.address}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2E75B6',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#2E75B6',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  placeCard: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  placeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  placeAddress: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
});

export default SearchScreen;