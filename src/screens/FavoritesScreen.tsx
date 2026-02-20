import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { removeFavorite, clearFavorites, setFavorites } from '../redux/favoritesSlice';
import { RootState } from '../redux/store';
import { getConnection, getFavorites, deleteFavorite, clearAllFavorites } from '../database/database';

const FavoritesScreen = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.favorites);

  useEffect(() => {
    const loadFavorites = async () => {
      const db = await getConnection();
      const savedFavorites = await getFavorites(db);
      dispatch(setFavorites(savedFavorites));
    };
    
    loadFavorites();
  }, [dispatch]);

  const handleRemove = async (id: string) => {
    Alert.alert(
      'Eliminar Favorito',
      '¿Estás seguro de eliminar este lugar de favoritos?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            dispatch(removeFavorite(id));
            const db = await getConnection();
            await deleteFavorite(db, id);
          },
        },
      ]
    );
  };

  const handleClearAll = () => {
    Alert.alert(
      'Limpiar Todos los Favoritos',
      '¿Estás seguro de eliminar TODOS tus favoritos?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar Todos',
          style: 'destructive',
          onPress: async () => {
            dispatch(clearFavorites());
            const db = await getConnection();
            await clearAllFavorites(db);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Favoritos ({favorites.length}/5)</Text>

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No tienes lugares favoritos guardados
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={favorites}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.favoriteCard}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Details', { place: item })}
                  style={styles.cardContent}
                >
                  <Text style={styles.placeName}>{item.name}</Text>
                  <Text style={styles.placeAddress}>{item.address}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleRemove(item.id)}
                >
                  <Text style={styles.deleteText}>🗑️</Text>
                </TouchableOpacity>
              </View>
            )}
          />

          <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
            <Text style={styles.clearButtonText}>Limpiar Todos</Text>
          </TouchableOpacity>
        </>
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
  favoriteCard: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginBottom: 10,
    overflow: 'hidden',
  },
  cardContent: {
    flex: 1,
    padding: 15,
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
  deleteButton: {
    backgroundColor: '#F44336',
    justifyContent: 'center',
    alignItems: 'center',
    width: 60,
  },
  deleteText: {
    fontSize: 24,
  },
  clearButton: {
    backgroundColor: '#F44336',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});

export default FavoritesScreen;