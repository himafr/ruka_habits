/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { HabitProvider } from './src/context/HabitContext';
import ContainerStack from './src/navigation/containerStack';
import { initDB } from './lib/db';
import { useEffect } from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  useEffect(initDB, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <HabitProvider>
          <SafeAreaProvider>
            <ContainerStack />
          </SafeAreaProvider>
        </HabitProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}

export default App;
