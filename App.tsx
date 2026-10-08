import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView, Button, Alert} from 'react-native';
import { LatestListenList } from './components/latestListenList';
import { WeeklySoundtracks } from './components/weeklySoundtracks';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.buttonContainer}>
        <Text style={styles.userIcon}></Text>
        <Text style={styles.selectedButton}>All</Text>
        <Text style={styles.button}>Music</Text>
        <Text style={styles.button}>Podcasts</Text>
        <Text style={styles.button}>Audiobooks</Text>
      </View>
      <LatestListenList/>
      <WeeklySoundtracks/>
      <StatusBar style="auto" />
      <Button onPress={() => Alert.alert('Alert', 'Alert Button pressed')} title="Alert" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: -15,
  },
  userIcon: {
    fontSize: 10,
    backgroundColor: 'red',
    height: 40,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  selectedButton: {
    fontSize: 16,
    color: 'black',
    backgroundColor: '#1ED760',
    padding:8,
    paddingHorizontal: 14,
    borderRadius: 30,
    height: 40,
  },
  button: {
    fontSize: 16,
    color: 'white',
    backgroundColor: '#333333',
    padding:8,
    paddingHorizontal: 14,
    borderRadius: 30,
    height: 40,
  },
});

