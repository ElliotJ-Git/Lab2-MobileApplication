// Imports
import { useMemo, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';

// Item type object
type LibraryItem = {
  id: number;
  title: string;
  subtitle: string;
  color: string;
  round?: boolean;
  pinned?: boolean;
  heart?: boolean;
};

// Library data
const LIBRARY: LibraryItem[] = [
  { id: 1, title: 'Liked Songs', subtitle: 'Playlist • Elliot', color: '#7564E8', pinned: true, heart: true },
  { id: 2, title: 'Time', subtitle: 'Playlist • Elliot', color: '#2e2e2e' },
  { id: 3, title: 'On Repeat', subtitle: 'Playlist • Made for Elliot', color: '#5b3fd6' },
  { id: 4, title: 'Crawlers', subtitle: 'Artist', color: '#2a3b7a', round: true },
  { id: 5, title: 'The Crane Wives', subtitle: 'Artist', color: '#111111', round: true },
  { id: 6, title: 'Chill Vibes 2026', subtitle: 'Playlist • Electro Posé', color: '#d98a63' },
  { id: 7, title: 'Good Kid', subtitle: 'Artist', color: '#3aa6c9', round: true },
  { id: 8, title: 'Me :)', subtitle: 'Playlist • Elliot', color: '#444444' },
];

// Library list component
export function LibraryList() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <View>
      <View style={styles.sortRow}>
        <View style={styles.sortLeft}>
          <Ionicons name="swap-vertical" size={22} color={colors.text} />
          <Text style={styles.sortLabel}>Recents</Text>
        </View>
        <Ionicons name="grid-outline" size={22} color={colors.text} />
      </View>

      {LIBRARY.map((item) => (
        <LibraryRow
          key={item.id}
          id={item.id}
          title={item.title}
          subtitle={item.subtitle}
          color={item.color}
          round={item.round}
          pinned={item.pinned}
          heart={item.heart}
          selected={selectedId === item.id}
          onPress={() => setSelectedId(item.id)}
        />
      ))}
    </View>
  );
}

// Props for a single row
type LibraryRowProps = LibraryItem & {
  selected: boolean;
  onPress: () => void;
};

// Single library row
function LibraryRow({ title, subtitle, color, round, pinned, heart, selected, onPress }: LibraryRowProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <Pressable style={styles.row} onPress={onPress}>
      <View style={[styles.art, { backgroundColor: color }, round && styles.artRound]}>
        {heart && <Ionicons name="heart" size={30} color={colors.white} />}
      </View>
      <View style={styles.textWrap}>
        <Text style={[styles.title, selected && styles.titleSelected]} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.subRow}>
          {pinned && <Ionicons name="pin" size={14} color={colors.green} />}
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

// Stylesheet
const makeStyles = (colors: Colors) => StyleSheet.create({
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  sortLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sortLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  art: {
    width: 56,
    height: 56,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  artRound: {
    borderRadius: 28,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 17,
  },
  titleSelected: {
    color: colors.green,
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  subtitle: {
    color: colors.subtext,
    fontSize: 14,
  },
});