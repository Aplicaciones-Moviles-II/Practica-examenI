import { enablePromise, openDatabase, SQLiteDatabase } from 'react-native-sqlite-storage';
import { Place } from '../models/Place';

enablePromise(true);

const tableName = 'Favorites';

export const getConnection = () => {
  return openDatabase({ name: 'tourism.db', location: 'default' });
};

export const createTable = async (db: SQLiteDatabase) => {
  await db.transaction((tx: any) => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS ${tableName} (
        id TEXT PRIMARY KEY,
        name TEXT,
        description TEXT,
        address TEXT,
        phone TEXT,
        email TEXT,
        website TEXT,
        openingHours TEXT,
        category TEXT,
        location TEXT,
        latitude REAL,
        longitude REAL
      );`
    );
  }).then(() => {
    console.log('Tabla creada exitosamente');
  }).catch((error: any) => {
    console.error('Error al crear tabla:', error);
  });
};

export const insertFavorite = async (db: SQLiteDatabase, place: Place) => {
  await db.transaction((tx: any) => {
    tx.executeSql(
      `INSERT OR REPLACE INTO ${tableName} 
       (id, name, description, address, phone, email, website, 
        openingHours, category, location, latitude, longitude) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        place.id,
        place.name,
        place.description,
        place.address,
        place.phone || null,
        place.email || null,
        place.website || null,
        place.openingHours || null,
        place.category,
        place.location,
        place.latitude || null,
        place.longitude || null,
      ]
    );
  }).then(() => {
    console.log('Favorito guardado');
  }).catch((error: any) => {
    console.error('Error al guardar favorito:', error);
  });
};

export const getFavorites = async (db: SQLiteDatabase): Promise<Place[]> => {
  try {
    const results = await db.executeSql(`SELECT * FROM ${tableName};`, []);
    let favorites: Place[] = [];
    results.forEach(result => {
      for (let i = 0; i < result.rows.length; i++) {
        favorites.push(result.rows.item(i));
      }
    });
    return favorites;
  } catch (error: any) {
    console.error('Error al obtener favoritos:', error);
    return [];
  }
};

export const deleteFavorite = async (db: SQLiteDatabase, id: string) => {
  await db.transaction((tx: any) => {
    tx.executeSql(`DELETE FROM ${tableName} WHERE id = ?;`, [id]);
  }).then(() => {
    console.log('Favorito eliminado');
  }).catch((error: any) => {
    console.error('Error al eliminar favorito:', error);
  });
};

export const clearAllFavorites = async (db: SQLiteDatabase) => {
  await db.transaction((tx: any) => {
    tx.executeSql(`DELETE FROM ${tableName};`);
  }).then(() => {
    console.log('Todos los favoritos eliminados');
  }).catch((error: any) => {
    console.error('Error al limpiar favoritos:', error);
  });
};