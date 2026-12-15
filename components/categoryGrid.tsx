// Imports
import { View, Text, StyleSheet } from 'react-native';

// Item type object
type CategoryItem = {
  id: number;
  title: string;
  color: string;
};

// Category data
const CATEGORIES: CategoryItem[] = [
  { id: 1, title: 'Music', color: '#E1118C' },
  { id: 2, title: 'Podcasts', color: '#006450' },
  { id: 3, title: 'Audiobooks', color: '#2A46A8' },
  { id: 4, title: 'Live Events', color: '#8400E7' },
  { id: 5, title: 'Made For You', color: '#8D67AB' },
];

// Category grid component
export function CategoryGrid() {
  return (
    <View style={styles.grid}>
      {CATEGORIES.map((item) => (
        <CategoryTile key={item.id} id={item.id} title={item.title} color={item.color} />
      ))}
    </View>
  );
}

// Single category tile
function CategoryTile({ title, color }: CategoryItem) {
  return (
    <View style={[styles.tile, { backgroundColor: color }]}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

// Stylesheet
const styles = StyleSheet.create({
  grid: {
    marginTop: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tile: {
    width: '48.5%',
    height: 60,
    borderRadius: 6,
    marginBottom: 14,
    padding: 10,
    overflow: 'hidden',
  },
  title: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});