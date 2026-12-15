// Imports
import { View, Text, StyleSheet } from 'react-native';

// Ad card component
export function AdCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Coca-Cola • Advertisement</Text>
      <Text style={styles.title}>Find a Christmas that feels like you.</Text>
      <View style={styles.pill}>
        <Text style={styles.pillText}>Shop now</Text>
      </View>
    </View>
  );
}

// Stylesheet
const styles = StyleSheet.create({
  card: {
    marginTop: 28,
    marginHorizontal: 12,
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#3a3a30',
  },
  label: {
    color: '#b3b3b3',
    fontSize: 13,
    marginBottom: 8,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
  },
  pill: {
    alignSelf: 'flex-end',
    marginTop: 16,
    backgroundColor: '#121212',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  pillText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
  },
});