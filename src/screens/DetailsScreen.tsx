import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite } from '../redux/favoritesSlice';
import { RootState } from '../redux/store';
import { insertFavorite, getConnection } from '../database/database';

const DetailsScreen = ({ route }: any) => {
  const { place } = route.params;
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.favorites);

  const isFavorite = favorites.some(fav => fav.id === place.id);
  const canAddFavorite = favorites.length < 5 && !isFavorite;

  const handleAddFavorite = async () => {
    if (canAddFavorite) {
      dispatch(addFavorite(place));
      const db = await getConnection();
      await insertFavorite(db, place);
    }
  };

  const openWebsite = () => {
    if (place.website) {
      Linking.openURL(place.website);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{place.name}</Text>
      
      <View style={styles.section}>
        <Text style={styles.label}>Descripción:</Text>
        <Text style={styles.text}>{place.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Dirección:</Text>
        <Text style={styles.text}>{place.address}</Text>
      </View>

      {place.phone && (
        <View style={styles.section}>
          <Text style={styles.label}>Teléfono:</Text>
          <Text style={styles.text}>{place.phone}</Text>
        </View>
      )}

      {place.email && (
        <View style={styles.section}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.text}>{place.email}</Text>
        </View>
      )}

      {place.openingHours && (
        <View style={styles.section}>
          <Text style={styles.label}>Horario:</Text>
          <Text style={styles.text}>{place.openingHours}</Text>
        </View>
      )}

      {place.website && (
        <TouchableOpacity style={styles.linkButton} onPress={openWebsite}>
          <Text style={styles.linkText}>Visitar sitio web</Text>
        </TouchableOpacity>
      )}

      {canAddFavorite && (
        <TouchableOpacity style={styles.favoriteButton} onPress={handleAddFavorite}>
          <Text style={styles.favoriteText}>Agregar a Favoritos</Text>
        </TouchableOpacity>
      )}

      {isFavorite && (
        <View style={styles.favoriteIndicator}>
          <Text style={styles.favoriteIndicatorText}>
            Este lugar ya está en tus favoritos
          </Text>
        </View>
      )}

      {favorites.length >= 5 && !isFavorite && (
        <View style={styles.warningBox}>
          <Text style={styles.warningText}>
            Máximo 5 favoritos alcanzado
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2E75B6',
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  text: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  linkButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
  },
  linkText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  favoriteButton: {
    backgroundColor: '#FFC107',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  favoriteText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  favoriteIndicator: {
    backgroundColor: '#E8F5E9',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  favoriteIndicatorText: {
    color: '#4CAF50',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  warningBox: {
    backgroundColor: '#FFF3E0',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  warningText: {
    color: '#F57C00',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default DetailsScreen;