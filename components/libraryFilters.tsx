// Imports
import { useMemo, useState } from 'react';
import { ScrollView, Text, Pressable, StyleSheet } from 'react-native';
import { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';

// Filter options
const FILTERS = ['Playlists', 'Podcasts', 'Albums', 'Artists'];

// Library filter chips component
export function LibraryFilters() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [active, setActive] = useState<string | null>(null);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.row}
    >
      {FILTERS.map((label) => (
        <Pressable
          key={label}
          onPress={() => setActive(active === label ? null : label)}
          style={[styles.chip, active === label && styles.chipActive]}
        >
          <Text style={[styles.chipText, active === label && styles.chipTextActive]}>
            {label}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

// Stylesheet
const makeStyles = (colors: Colors) => StyleSheet.create({
  scroll: {
    flexGrow: 0,
    marginTop: 16,
  },
  row: {
    gap: 8,
    paddingHorizontal: 16,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: colors.title,
  },
  chipActive: {
    backgroundColor: colors.green,
  },
  chipText: {
    color: colors.text,
    fontSize: 15,
  },
  chipTextActive: {
    color: colors.black,
  },
});