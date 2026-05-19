import React, { useState, useEffect } from 'react';
import { StyleSheet,StatusBar, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { PaperProvider } from 'react-native-paper';
import { ToastProvider } from 'react-native-toast-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from './src/redux/Store';
import {
  setIsUserLoggedIn,
  setIsUserLoginType,
} from './src/redux/slice/AuthSlice';
import { LoaderProvider } from './src/utils/common/LoaderContext';
import AuthNavigation from './src/navigation/AuthNavigation';
import UserNavigation from './src/navigation/UserNavigation';
import ChefNavigation from './src/navigation/ChefNavigation';
import { theme } from './src/Resources';
import CustomSplashScreen from './src/screens/common/CustomSplashScreen';
import { useDispatch, useSelector } from 'react-redux';
import Loader from './src/components/Loader';
import { LocationProvider } from './src/context/LocationContext';
import { loadCart } from './src/redux/slice/cartSlice';
import { AlertProvider } from './src/context/AlertContext';

const LoadNavigationControl = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const fetchUserDetails = async () => {
    const isUserLoggedIn = await AsyncStorage.getItem('myCooks_isUserLoggedIn');
    const isUserLoginType: any = await AsyncStorage.getItem('myCooks_LoginType');

    if (isUserLoggedIn) {
      dispatch(setIsUserLoggedIn(true));
      if (isUserLoginType) {
        dispatch(setIsUserLoginType(parseInt(isUserLoginType)));
      }
    } else {
      dispatch(setIsUserLoggedIn(false));
      dispatch(setIsUserLoginType(0));
    }

    const savedCart = await AsyncStorage.getItem('cart');
    if (savedCart) {
      try {
        dispatch(loadCart(JSON.parse(savedCart)));
      } catch (err) {
        console.log('Cart parse error:', err);
      }
    }

    setLoading(false);
  };

  const userLoggedStatus = useSelector((state: any) => state.userInfo.isUserLoggedIn);
  const userLoginType = useSelector((state: any) => state.userInfo.isUserLoginType);

  if (loading) return null;

  return userLoggedStatus
    ? userLoginType === 1
      ? <UserNavigation />
      : (<ChefNavigation />)
    : <AuthNavigation />;
};

const App: React.FC = () => {
  const [isSplashVisible, setIsSplashVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSplashVisible(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Provider store={store}>
      <LoaderProvider>
        <ToastProvider>
          <SafeAreaProvider>
          <StatusBar
            translucent={true}
            backgroundColor="transparent"
            barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
          />
            <NavigationContainer>
              <LocationProvider>
                <PaperProvider theme={theme}>
                  <AlertProvider>
                    <Loader />
                    {isSplashVisible ? <CustomSplashScreen /> : <LoadNavigationControl />}
                  </AlertProvider>
                </PaperProvider>
              </LocationProvider>
            </NavigationContainer>
          </SafeAreaProvider>
        </ToastProvider>
      </LoaderProvider>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
