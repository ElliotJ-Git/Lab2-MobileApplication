// Imports
import {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, View, Pressable, StyleSheet} from 'react-native';
import { LatestListenList } from '../components/latestListenList';
import { WeeklySoundtracks } from '../components/weeklySoundtracks';
import { colors } from '../theme';

// Filter options
const FILTERS = ['All', 'Music', 'Podcasts', 'Audiobooks'];

// HomeScreen component
export default function HomeScreen() {
  const [active, setActive] = useState('All');

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.avatar}/>
        {FILTERS.map((label) => (
          <Pressable key={label} onPress={() => setActive(label)} style={[styles.pill, active === label && styles.pillActive]}>
            <Text style={[styles.pillText, active === label && styles.pillTextActive]}>{label}</Text>
          </Pressable>
        ))}
      </View>

      // Latest Listen and Weekly Soundtracks components
      <LatestListenList/>
      <WeeklySoundtracks/>
    </ScrollView>
  );
}

//Stylesheet
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    marginTop: 72,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.profile,
    marginRight: 4,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.title,
  },
  pillActive: {
    backgroundColor: colors.green,
  },
  pillText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
  },
  pillTextActive: {
    color: colors.black,
  },
});