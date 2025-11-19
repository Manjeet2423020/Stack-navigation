import { View, Text } from 'react-native';
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import ScreenA from './screens/ScreenA';
import ScreenB from './screens/ScreenB';

const Stack = createStackNavigator();

const StackNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="ScreenA"
          component={ScreenA}
          option={{ title: 'Screen A' }}
        />
        <Stack.Screen
          name="ScreenB"
          component={ScreenB}
          option={{ title: 'Screen B' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigator;
