import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';
import ListsScreen from './src/screens/ListsScreen';
import ListDetailsScreen from './src/screens/ListDetailsScreen';
import ScannerScreen from './src/screens/ScannerScreen';
import PurchasesScreen from './src/screens/PurchasesScreen';
import AnalyticsScreen from './src/screens/AnalyticsScreen';
import OffersScreen from './src/screens/OffersScreen';
import SettingsScreen from './src/screens/SettingsScreen';

export type RootStackParamList = {
  Lists: undefined;
  ListDetails: { listId: string };
  Scanner: { listId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function ListsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Lists" component={ListsScreen} options={{ title: 'Списки' }} />
      <Stack.Screen name="ListDetails" component={ListDetailsScreen} options={{ title: 'Список' }} />
      <Stack.Screen name="Scanner" component={ScannerScreen} options={{ title: 'Сканер' }} />
    </Stack.Navigator>
  );
}

const Tabs = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tabs.Navigator>
          <Tabs.Screen name="Дом" component={ListsStack} options={{ headerShown: false }} />
          <Tabs.Screen name="Покупки" component={PurchasesScreen} />
          <Tabs.Screen name="Аналитика" component={AnalyticsScreen} />
          <Tabs.Screen name="Акции" component={OffersScreen} />
          <Tabs.Screen name="Настройки" component={SettingsScreen} />
        </Tabs.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
