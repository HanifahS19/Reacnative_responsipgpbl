import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { LikeBookmarkProvider } from "../LikeBookmarkContext";


export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <LikeBookmarkProvider>

    
    
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Beranda',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />

      <Tabs.Screen
        name="grafik"
        options={{
          title: 'Grafik',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="person" color={color} />,
        }}
      />

      <Tabs.Screen
        name="lokasi"
        options={{
          title: 'List Data',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="location" color={color} />,
        }}
      />
      <Tabs.Screen
        name="mapwebview"
        options={{
          title: 'Leaflet Map',tabBarIcon: ({ color }) => <IconSymbol size={28}
            name="map.fill"
            color={color}
          />,
        }}
      />
       <Tabs.Screen
        name="gmap"
        options={{
          title: 'gmap API',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="mappin" color={color} />,
        }}
      />
    </Tabs>
    </LikeBookmarkProvider>
  );
}
