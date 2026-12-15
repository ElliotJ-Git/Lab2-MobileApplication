// Imports
import { useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { ProfileButton } from '../components/profileButton';
import { LibraryFilters } from '../components/libraryFilters';
import { LibraryList } from '../components/libraryList';

// LibraryScreen component
export default function LibraryScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <ProfileButton size={40} />
        <Text style={styles.heading}>Your Library</Text>
        <Ionicons name="search-outline" size={28} color={colors.text} />
        <Ionicons name="add" size={34} color={colors.text} />
      </View>

      <LibraryFilters />
      <LibraryList />
    </ScrollView>
  );
}

// Stylesheet
const makeStyles = (colors: Colors) => StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    paddingTop: 12,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    paddingHorizontal: 16,
  },
  heading: {
    flex: 1,
    color: colors.text,
    fontSize: 26,
    fontWeight: '700',
    marginLeft: -2,
  },
});