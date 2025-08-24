import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AuthProvider } from './contexts/AuthContext'; // path depends on your project structure
import SearchScreen from './screens/SearchScreen';
import LoginScreen from './screens/LoginScreen';
import TicketDetails from './screens/TicketDetails';
import CheckoutScreen from './screens/CheckoutScreen';
import BidScreen from './screens/BidScreen';
import SignUpScreen from './screens/SignUpScreen';
import AccountScreen from './screens/AccountScreen';
import MyTicketsScreen from './screens/MyTicketsScreen';
import GamesScreen from './screens/GamesScreen';
import SellConfirmationScreen from './screens/SellConfirmationScreen';


let Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AuthProvider>
      <StatusBar style="auto" />
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="LoginScreen" component={LoginScreen} options={{headerShown: false}}/>
          <Stack.Screen name="SearchScreen" component={SearchScreen} options={{headerShown: false, headerTitle: ""}}/>
          <Stack.Screen name="MyTicketsScreen" component={MyTicketsScreen} options={{headerShown: false, headerTitle:""}}/>
          <Stack.Screen name="TicketDetails" component={TicketDetails} options={{headerShown: false, headerTitle: ""}}/>
          <Stack.Screen name="BidScreen" component={BidScreen} options={{headerShown: false, headerTitle: ""}}/>
          <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} options={{headerShown: false, headerTitle: ""}}/>
          <Stack.Screen name="AccountScreen" component={AccountScreen} options={{headerShown: false}} />
          <Stack.Screen name="GamesScreen" component={GamesScreen} options={{headerShown: false, headerTitle:""}}/>
          <Stack.Screen name="SellConfirmationScreen" component={SellConfirmationScreen} options={{headerShown: true, headerTitle:""}}/>
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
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
