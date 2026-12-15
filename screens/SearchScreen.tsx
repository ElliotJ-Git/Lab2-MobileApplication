// Imports
import { useMemo } from 'react';
import { ScrollView, View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { CategoryGrid } from '../components/categoryGrid';
import { AdCard } from '../components/adCard';
import { DiscoverShelf } from '../components/discoverShelf';

import { ProfileButton } from '../components/profileButton';

// SearchScreen component
export default function SearchScreen() {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => makeStyles(colors, isDark), [colors, isDark]);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <ProfileButton size={40} />        
        <Text style={styles.heading}>Search</Text>
        <Ionicons name="camera-outline" size={30} color={colors.text} />
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={26} color="#121212" />
        <TextInput
          placeholder="What do you want to listen to?"
          placeholderTextColor="#4d4d4d"
          style={styles.input}
        />
      </View>

      <CategoryGrid />
      <AdCard />
      <DiscoverShelf />
    </ScrollView>
  );
}

// Stylesheet
const makeStyles = (colors: Colors, isDark: boolean) => StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  heading: {
    flex: 1,
    color: colors.text,
    fontSize: 28,
    fontWeight: '700',
  },
  searchBar: {
    marginTop: 20,
    height: 52,
    borderRadius: 6,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: isDark ? colors.white : colors.title,
  },
  input: {
    flex: 1,
    color: '#121212',
    fontSize: 17,
    fontWeight: '600',
  },
});