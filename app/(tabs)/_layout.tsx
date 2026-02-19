import { useThemeContext } from '@/context/ThemeContext';
import { Tabs } from 'expo-router';
import React from 'react';
import { Image } from 'react-native';

import { IconSymbol } from '@/components/ui/icon-symbol';
const IconConfig = require('@/assets/images/configuracion.png')
const CafeConfig = require('@/assets/images/cafe.png')

export default function TabLayout() {
  const { colors } = useThemeContext();

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: colors.tabBarBackground,
        },
        tabBarActiveTintColor: colors.tabBarActiveTint,
        tabBarInactiveTintColor: colors.tabBarInactiveTint,
        headerStyle: {
          backgroundColor: colors.headerBackground,
        },
        headerTintColor: colors.text,
      }}>
      <Tabs.Screen
        name="main"
        options={{
          headerShown: true,
          title: 'Inicio',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          href: null,
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="cafeScreen"
        options={{
          title: 'Café del día',
          tabBarIcon: ({ color }) => (
            <Image
              source={CafeConfig}
              style={{
                width: 24,
                height: 24,
                tintColor: color,
              }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="config"
        options={{
          title: 'Configuración',
          tabBarIcon: ({ color }) => (
            <Image
              source={IconConfig}
              style={{
                width: 24,
                height: 24,
                tintColor: color,
              }}
            />
          ),
        }}
      />

    </Tabs>
  );
}
