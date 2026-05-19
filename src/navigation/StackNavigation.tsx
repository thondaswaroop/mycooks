import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ChefHomeScreen from '../screens/chef/ChefHomeScreen';
import ChefMenuScreen from '../screens/chef/menu/ChefMenuScreen';
import ChefProfileScreen from '../screens/chef/ChefProfileScreen';
import AddItemScreen from '../screens/chef/menu/AddItemScreen';
import NotificationScreen from '../screens/chef/NotificationScreen';
import UserHomeScreen from '../screens/user/UserHomeScreen';
import CartScreen from '../screens/user/CartScreen';
import MySubscriptionScreen from '../screens/user/MySubscriptionScreen';
import UserProfileScreen from '../screens/user/UserProfileScreen';
import EditItemScreen from '../screens/chef/menu/EditItemScreen';
import ItemViewScreen from '../screens/user/ItemView';

const Stack = createNativeStackNavigator();

const ChefHomeNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="ChefHomeScreen">
      <Stack.Screen
        name="ChefHomeScreen"
        component={ChefHomeScreen}
        options={{ headerShown: false, headerTitle: 'Home' }}
      />
      <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
    </Stack.Navigator>
  );
};

const ChefMenuNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="ChefMenuScreen">
      <Stack.Screen
        name="ChefMenuScreen"
        component={ChefMenuScreen}
        options={{ headerShown: false, headerTitle: 'Menu' }}
      />
      <Stack.Screen
        name="AddItemScreen"
        component={AddItemScreen}
        options={{ headerShown: false, headerTitle: 'Manage Menu' }}
      />
      <Stack.Screen
        name="EditItemScreen"
        component={EditItemScreen}
        options={{ headerShown: false, headerTitle: 'Manage Menu' }}
      />
      <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
    </Stack.Navigator>
  );
};

const ChefProfileNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="ChefProfileScreen">
      <Stack.Screen
        name="ChefProfileScreen"
        component={ChefProfileScreen}
        options={{ headerShown: false, headerTitle: 'Profile' }}
      />
    </Stack.Navigator>
  );
};

// const ChefMenuNavigation = () => {
//   return (<></>)
// }
const UserHomeNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="UserHomeScreen">
      <Stack.Screen
        name="UserHomeScreen"
        component={UserHomeScreen}
        options={{ headerShown: false, headerTitle: 'Home' }}
      />
      <Stack.Screen
        name="ItemView"
        component={ItemViewScreen}
        options={{ headerShown: false, headerTitle: 'Item Details' }}
      />
    </Stack.Navigator>
  );
};

const UserSubscriptionNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="MySubscriptionScreen">
      <Stack.Screen
        name="MySubscriptionScreen"
        component={MySubscriptionScreen}
        options={{ headerShown: false, headerTitle: 'My Subscriptions' }}
      />
    </Stack.Navigator>
  );
};

const UserCartNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="CartScreen">
      <Stack.Screen
        name="CartScreen"
        component={CartScreen}
        options={{ headerShown: false, headerTitle: 'My Cart' }}
      />
    </Stack.Navigator>
  );
};

const UserProfileNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="UserProfileScreen">
      <Stack.Screen
        name="UserProfileScreen"
        component={UserProfileScreen}
        options={{ headerShown: false, headerTitle: 'Profile' }}
      />
    </Stack.Navigator>
  );
};

export { ChefHomeNavigation, ChefMenuNavigation, ChefProfileNavigation, UserHomeNavigation, UserSubscriptionNavigation,UserCartNavigation, UserProfileNavigation };
