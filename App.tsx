/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootStackParamList } from './src/types/navigationTypes';
import LoginScreen from './src/screens/LoginScreen';
import ActiveOrdersScreen from './src/screens/ActiveOrdersScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import { ProductProvider } from './src/context/ProductsContext';
import ScanScreen from './src/screens/bottomtab/ScanScreen';
import { useEffect, useState } from 'react';
import { loadToken, setToken } from './src/service/localStorageManager';


function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const Stack = createNativeStackNavigator<RootStackParamList>();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      const token = await loadToken();
      setToken(token!!)
      setIsLoggedIn(!!token);
    };
    initAuth();
  }, []);
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <ProductProvider>
          <Stack.Navigator initialRouteName={isLoggedIn ? 'ActiveOrdersScreen' : 'LoginScreen'}
            screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
            <Stack.Screen name='LoginScreen' component={LoginScreen} />
            <Stack.Screen name='ActiveOrdersScreen' component={ActiveOrdersScreen} />
            <Stack.Screen name='ProcessOrderScreen' component={ProductsScreen} />
            <Stack.Screen name='CameraScreen' component={ScanScreen} />
          </Stack.Navigator>
        </ProductProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
