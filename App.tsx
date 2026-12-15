// Imports
import React from 'react';
import { StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

//Theme and Auth Context
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';

// Screens
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import LibraryScreen from './screens/LibraryScreen';
import ProfileScreen from './screens/ProfileScreen';
import LoginScreen from './screens/LoginScreen';

type IconName = keyof typeof Ionicons.glyphMap;

// Basic tab icons
const TAB_ICONS: Record<string, [IconName, IconName]> = {
  Home: ['home', 'home-outline'],
  Search: ['search', 'search-outline'],
  Library: ['library', 'library-outline'],
  Premium: ['star', 'star-outline'],
  Create: ['add', 'add-outline'],
};

// Navigation setup
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Empty placeholder for unsupported buttons
const Placeholder = () => null;
const blockPress = {tabPress: (e: any) => e.preventDefault()};

// Tabs component for bottom navigation
function Tabs() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.subtext,
        tabBarStyle: { 
            backgroundColor: colors.bg,
            borderTopWidth: 0,
            paddingTop: 8,
            height: 64 + insets.bottom, 
            paddingBottom: insets.bottom 
          },
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ color, focused }) => {
          const icons = TAB_ICONS[route.name] ?? ['help-circle', 'help-circle-outline'];
          
          return <Ionicons name={focused ? icons[0] : icons[1]} size={26} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Library" options={{ tabBarLabel: 'Your Library' }} component={LibraryScreen} />
      <Tab.Screen name="Premium" component={Placeholder} listeners={{ tabPress: (e) => e.preventDefault() }} />
      <Tab.Screen name="Create" component={Placeholder} listeners={{ tabPress: (e) => e.preventDefault() }} />

    </Tab.Navigator>
  );
}

// Navigation theme to match app colors
function RootNavigator() {
  const { isLoggedIn } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <>
          <Stack.Screen name="Tabs" component={Tabs} />
          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{ animation: 'slide_from_left' }}
          />
        </>
      ) : (
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ animationTypeForReplace: 'pop' }} // slides back out on logout
        />
      )}
    </Stack.Navigator>
  );
}

// Content of the app, wrapped in theme and auth providers
function AppContent() {
  const { colors, isDark } = useTheme();
  const base = isDark ? DarkTheme : DefaultTheme;
  const navTheme = { ...base, colors: { ...base.colors, background: colors.bg } };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg }]} edges={['top']}>
      <NavigationContainer theme={navTheme}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaView>
  );
}

// Main App component
export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

// Stylesheet
const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  tabLabel: {
    fontSize: 11,
  },
})
