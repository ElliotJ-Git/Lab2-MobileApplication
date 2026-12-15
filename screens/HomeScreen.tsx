import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView, Button, Alert} from 'react-native';
import { LatestListenList } from '../components/latestListenList';
import { WeeklySoundtracks } from '../components/weeklySoundtracks';

export default function HomeScreen() {
  return (
    <SafeAreaView>
      <View >
        <Text></Text>
        <Text>All</Text>
        <Text>Music</Text>
        <Text>Podcasts</Text>
        <Text>Audiobooks</Text>
      </View>
      <LatestListenList/>
      <WeeklySoundtracks/>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

