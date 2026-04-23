import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MainStack from './MainStack';
import BottomTabs from './BottomTabs';
import LoginScreen from '../screens/LoginScreen';
import { useAppContext } from '../context/AppContext';

const Stack = createStackNavigator();

const RootNavigator = () => {
  const { isAuthenticated } = useAppContext();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        <>
          <Stack.Screen name="Tabs" component={BottomTabs} />
          <Stack.Screen name="Main" component={MainStack} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;