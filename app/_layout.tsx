import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ThemeProvider, useThemeContext } from '@/context/ThemeContext';
import * as NavigationBar from 'expo-navigation-bar';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { ActivityIndicator, Image, Text, View } from 'react-native';
import 'react-native-reanimated';



function InitialLoading() {
  return (
    <View style={{
      flex: 1,
      backgroundColor: '#E6F4FE', // Color fijo temporal
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      {/* Logo de la aplicación */}
      <Image
        source={require('@/assets/images/logo_app.png')}
        style={{
          width: 120,
          height: 120,
          resizeMode: 'contain',
          marginBottom: 30,
        }}
      />

      {/* Indicator de carga */}
      <ActivityIndicator size="large" color="#769baa" />

      {/* Texto de carga */}
      <Text style={{
        marginTop: 20,
        color: '#FFFFFF',
        fontSize: 16
      }}>
        Cargando...
      </Text>
    </View>
  );
}


function StackLayout() {
  const { colors, isDarkMode } = useThemeContext();
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    const updateSystemUI = async () => {
      try {
        await SystemUI.setBackgroundColorAsync(colors.headerBackground);
        await NavigationBar.setBackgroundColorAsync(colors.headerBackground);
        await NavigationBar.setButtonStyleAsync(isDarkMode ? 'light' : 'dark');
      } catch (error) {
        console.log('Error updating system UI:', error);
      }
    };

    updateSystemUI();
  }, [colors.headerBackground, isDarkMode]);


  if (loading) {
    return <InitialLoading />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.headerBackground,
          },
          headerTintColor: colors.text,
          headerTitleStyle: {
            fontWeight: '600',
            fontSize: 19,
          },
          headerTitleAlign: 'left',
          contentStyle: {
            backgroundColor: colors.background,
          },
          headerShadowVisible: false,
        }}
      >
        {/* Redirigir automáticamente según autenticación */}
        {isAuthenticated ? (
          <Stack.Screen
            name="(tabs)"
            options={{
              headerShown: false,
              gestureEnabled: false
            }}
          />
        ) : (
          <Stack.Screen
            name="login"
            options={{
              headerShown: false,
              gestureEnabled: false
            }}
          />
        )}

        <Stack.Screen
          name="detailclient"
          options={{
            presentation: 'card',
            headerShown: true,
            title: 'Detalle del Cliente',
          }}
        />
      </Stack>
      <StatusBar
        style={isDarkMode ? 'light' : 'dark'}
        backgroundColor={colors.headerBackground}
      />
    </View>
  );
}

function RootLayoutWithAuth() {
  /*const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });
  
  if (!loaded) {
    return <InitialLoading />;
  }*/

  return (
    <ThemeProvider>
      <AuthProvider>
        <StackLayout />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default RootLayoutWithAuth;