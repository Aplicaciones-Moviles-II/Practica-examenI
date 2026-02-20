import './polyfills';  // <-- AGREGAR ESTA LÍNEA AL INICIO
import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import AppNavigator from './src/navigation/AppNavigator';
import { getConnection, createTable } from './src/database/database';

const App = () => {
  useEffect(() => {
    initializeDatabase();
  }, []);

  const initializeDatabase = async () => {
    try {
      const db = await getConnection();
      await createTable(db);
      console.log('Base de datos inicializada');
    } catch (error) {
      console.error('Error al inicializar base de datos:', error);
    }
  };

  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
};

export default App;