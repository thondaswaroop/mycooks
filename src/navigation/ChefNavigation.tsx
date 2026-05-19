import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  ChefHomeNavigation,
  ChefProfileNavigation,
  ChefMenuNavigation,
} from './StackNavigation';
import Ficon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GlobalColors } from '../styles/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';

const Tab = createBottomTabNavigator();

const ChefNavigation = () => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: GlobalColors.colors.white,
          tabBarInactiveTintColor: GlobalColors.colors.black,
        }}
      >
        <Tab.Screen
          name="Home"
          component={ChefHomeNavigation}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ color, size }) => (
              <Ficon name="home" color={color} size={25} />
            ),
          }}
        />

        <Tab.Screen
          name="Menu"
          component={ChefMenuNavigation}
          options={{
            tabBarLabel: 'Menu',
            tabBarIcon: ({ color, size }) => (
              <Ficon name="menu" color={color} size={25} />
            ),
          }}
        />

        <Tab.Screen
          name="Profile"
          component={ChefProfileNavigation}
          options={{
            tabBarLabel: 'Profile',
            tabBarIcon: ({ color, size }) => (
              <Icon name="person" color={color} size={25} />
            ),
          }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: GlobalColors.colors.primaryColor,
  },
  tabBar: {
    backgroundColor: GlobalColors.colors.primaryColor,
    borderTopWidth: 0,
    fontFamily: 'Poppins-Regular',
    height: 70,
    paddingBottom: 30,
    marginBottom:5,
    paddingTop: 5,
  },
});

export default ChefNavigation;
