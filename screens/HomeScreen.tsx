// Imports
import {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, View, Pressable, StyleSheet} from 'react-native';
import { LatestListenList } from '../components/latestListenList';
import { WeeklySoundtracks } from '../components/weeklySoundtracks';
import { useMemo } from 'react';
import { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '@react-navigation/native';

// Filter options
const FILTERS = ['All', 'Music', 'Podcasts', 'Audiobooks'];

// HomeScreen component
export default function HomeScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const [active, setActive] = useState('All');
  const navigation = useNavigation<any>();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.navigate('Profile')}>
          <View style={styles.avatar}/>
        </Pressable>
        {FILTERS.map((label) => (
          <Pressable key={label} onPress={() => setActive(label)} style={[styles.pill, active === label && styles.pillActive]}>
            <Text style={[styles.pillText, active === label && styles.pillTextActive]}>{label}</Text>
          </Pressable>
        ))}
      </View>

      <LatestListenList/>
      <WeeklySoundtracks/>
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