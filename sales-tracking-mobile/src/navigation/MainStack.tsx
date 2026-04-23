import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import LeadsScreen from '../screens/LeadsScreen';
import SalesScreen from '../screens/SalesScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AddEmployeeScreen from '../screens/AddEmployeeScreen';
import AddProductScreen from '../screens/AddProductScreen';
import EnterSalesScreen from '../screens/EnterSalesScreen';

const Stack = createStackNavigator();

const MainStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Leads" component={LeadsScreen} />
      <Stack.Screen name="Sales" component={SalesScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="AddEmployee" component={AddEmployeeScreen} />
      <Stack.Screen name="AddProduct" component={AddProductScreen} />
      <Stack.Screen name="EnterSales" component={EnterSalesScreen} />
    </Stack.Navigator>
  );
};

export default MainStack;