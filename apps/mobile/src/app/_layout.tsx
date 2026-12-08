import { Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold } from '@expo-google-fonts/nunito';
import {
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from '@expo-google-fonts/poppins';
import { Tabs } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import type { ColorValue } from 'react-native';

import { Icon, type IconName } from '@/components/tandrust/icons';
import { LocationSheet } from '@/components/tandrust/location-header';
import { C, F } from '@/constants/tandrust';
import { AppStateProvider } from '@/state/app-state';

SplashScreen.preventAutoHideAsync();

function tabIcon(name: IconName) {
  return function TabIcon({ color }: { color: ColorValue }) {
    return <Icon name={name} color={color} />;
  };
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <AppStateProvider>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: C.bg },
          tabBarActiveTintColor: C.primary,
          tabBarInactiveTintColor: C.muted,
          tabBarStyle: { backgroundColor: C.card, borderTopColor: C.line },
          tabBarLabelStyle: { fontFamily: F.bodyBold, fontSize: 11 },
        }}>
        <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: tabIcon('home') }} />
        <Tabs.Screen name="stores" options={{ title: 'Stores', tabBarIcon: tabIcon('store') }} />
        <Tabs.Screen name="orders" options={{ title: 'Orders', tabBarIcon: tabIcon('rec') }} />
        <Tabs.Screen name="account" options={{ title: 'Account', tabBarIcon: tabIcon('user') }} />
      </Tabs>
      <LocationSheet />
    </AppStateProvider>
  );
}
