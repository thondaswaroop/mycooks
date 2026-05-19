// src/context/LocationContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import Geolocation from 'react-native-geolocation-service';
import { PermissionsAndroid, Platform } from 'react-native';
import { AppEnvironment } from '../constants';

type LocationContextType = {
  address: string;
  lat: number | null;
  lng: number | null;
  setLocation: (lat: number, lng: number, address: string) => void;
};

const LocationContext = createContext<LocationContextType>({
  address: '',
  lat: null,
  lng: null,
  setLocation: () => { },
});

export const LocationProvider = ({ children }: any) => {
  const [address, setAddress] = useState('');
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);

  const setLocation = (la: number, lo: number, ad: string) => {
    setLat(la);
    setLng(lo);
    setAddress(ad);
  };

  useEffect(() => {
    const requestPermission = async () => {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      }
      return true;
    };

    const getAddress = async (lat: any, lon: any) => {
      const apiKey = AppEnvironment.GoogleMapApiKey;
      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lon}&key=${apiKey}`;
      const response = await fetch(url);
      const data = await response.json();
      if (data.results.length > 0) {
        setAddress(data.results[0].formatted_address);
      }
    };

    const fetchLocation = async () => {
      const hasPermission = await requestPermission();
      if (!hasPermission) return;

      Geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          getAddress(latitude, longitude);
        },
        (error) => {
          console.error('Location Error:', error.message);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
      );
    };

    fetchLocation();
  }, []);

  return (
    <LocationContext.Provider value={{ address, lat, lng, setLocation }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);
