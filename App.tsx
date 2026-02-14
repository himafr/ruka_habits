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
import { initDB } from './src/core/database/db';
import { useEffect } from 'react';
import { ensureNotificationPermission } from './lib/notifications';
import { notificationManager } from './src/core/notification/notificationManger';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  useEffect(()=>{
    initDB()
     async function init() {
      await ensureNotificationPermission();
      await notificationManager.init(); 
    }
    init();
  }, []);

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
