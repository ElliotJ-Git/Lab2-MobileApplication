//Imports
import React from 'react';
import { StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { colors } from './theme';

// Screens
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import LibraryScreen from './screens/LibraryScreen';

type IconName = keyof typeof Ionicons.glyphMap;

//Basic tab icons
const TAB_ICONS: Record<string, [IconName, IconName]> = {
  Home: ['home', 'home-outline'],
  Search: ['search', 'search-outline'],
  Library: ['library', 'library-outline'],
  Premium: ['star', 'star-outline'],
  Create: ['add', 'add-outline'],
};

//Navigation setup
const Tab = createBottomTabNavigator();

//Empty placeholder for unsupported buttons
const Placeholder = () => null;

//Tabs component for bottom navigation
function Tabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.subtext,
        tabBarStyle: [
          styles.tabBar,
          { height: 64 + insets.bottom, paddingBottom: insets.bottom },
        ],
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
const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg,
  },
};

// Main App component
export default function App() {
  return (
    <SafeAreaProvider>
      {/* Top safe area is handled here once, so screens don't need their own */}
      <SafeAreaView style={styles.safe} edges={[]}>
        <NavigationContainer theme={navTheme}>
          <StatusBar style="light" />
          <Tabs />
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// Stylesheet
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  tabBar: {
    backgroundColor: colors.bg,
    borderTopWidth: 0,
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: 11,
  },
})
