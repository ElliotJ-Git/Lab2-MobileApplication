// Imports
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useMemo } from 'react';
import { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';

// Item type object
type DiscoverItem = {
  id: number;
  title: string;
  color: string;
};

// Discover data
const DISCOVER: DiscoverItem[] = [
  { id: 1, title: 'Pop Rising', color: '#5a1f3a' },
  { id: 2, title: 'Late Night Lo-fi', color: '#1c1c24' },
  { id: 3, title: 'Rock Classics', color: '#b3121f' },
  { id: 4, title: 'New Indie', color: '#2f5d50' },
];

// Discover shelf component
export function DiscoverShelf() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Discover something new</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {DISCOVER.map((item) => (
          <View key={item.id} style={[styles.tile, { backgroundColor: item.color }]}>
            <Text style={styles.tileTitle}>{item.title}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

// Stylesheet
const makeStyles = (colors: Colors) => StyleSheet.create({
  container: {
    marginTop: 28,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 14,
  },
  tile: {
    width: 120,
    height: 160,
    borderRadius: 6,
    marginRight: 14,
    padding: 10,
    justifyContent: 'flex-end',
  },
  tileTitle: {
    color: 'white',
    fontSize: 15,
    fontWeight: '700',
  },
});