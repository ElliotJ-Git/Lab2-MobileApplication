// Imports
import {View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

// Item type object
type LatestListenItem = {
  key: number;
  title: string;
  color: string;
};

// Latest Listen data
const LatestListenData: LatestListenItem[] = [
  { key: 1, title: 'SPIT IN MY FACE! Radio', color: '#FDE54F' },
  { key: 2, title: 'daylist', color: '#255CAF' },
  { key: 3, title: 'Liked Songs', color: '#7564E8' },
  { key: 4, title: 'Another Dance Radio', color: '#96EFB5' },
  { key: 5, title: 'Cinder >:)', color: '#743514' },
  { key: 6, title: 'PHTHALO', color: '#003226' },
  { key: 7, title: 'Chill Out Dude', color: '#FEA4C0' },
  { key: 8, title: 'Cobalt', color: '#85945D' },
];

// Latest Listen List component
export function LatestListenList() {
  return (
    <View style={styles.container}>
      {LatestListenData.map((item) => (
        <LatestListen key={item.key} title={item.title} color={item.color} />
      ))}
    </View>
  );
}

// Latest Listen card component
function LatestListen({ title, color }: LatestListenItem) {
  return (
    <View style={[styles.card]}>
      <View style={[styles.icon, { backgroundColor: color }]}/>
      <Text style={styles.title} numberOfLines={2}>
        {title}
        </Text>
    </View>
  );
}

// Stylesheet
const styles = StyleSheet.create({
  container: {
    marginTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48.5%',
    height: 56,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.title,
    borderRadius: 6,
    overflow: 'hidden',
  },
  icon: {
    width: 56,
    height: 56,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
    paddingHorizontal: 8,
  },
});