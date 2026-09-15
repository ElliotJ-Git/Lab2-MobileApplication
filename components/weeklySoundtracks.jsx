import {View, Text, StyleSheet } from 'react-native';

export function WeeklySoundtracks() {
  return (
    <View style={styles.weeklyContainer}>
        <Text style={styles.weeklySoundtracksTitle}> Soundtrack your Tuesday afternoon </Text>
        <View style={styles.weeklySoundtracksContainer}>
            {weeklySoundtracks.map((item, index) => (
                <WeeklySoundtrack key={index} color={item.color} />
            ))}
        </View>
    </View>
  );
}

function WeeklySoundtrack({ color }) {
  return (
    <View style={styles.soundtrackContainer}>
        <Text style={[styles.weeklySoundtrackIcon, { backgroundColor: color }]}></Text>
        <Text style={[styles.weeklySoundtrackDescription]}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
        </Text>
    </View>
    );}
    

const weeklySoundtracks = [
    { color: '#FDE54F' },
    { color: '#255CAF' },
    { color: '#7564E8' },
];

const styles = StyleSheet.create({
    weeklyContainer: {
        marginTop: 140,
        height: '40%',
        flexDirection: 'column',
        width: '100%',
        alignItems: 'left',
    },
    weeklySoundtracksTitle: {
        fontSize: 20,
        color: 'white',
    },
    weeklySoundtracksContainer: {
    marginTop: 20,
    flexDirection: 'row',
    },
    soundtrackContainer: {
    flexDirection: 'column',
    marginRight: 20,
    overflow: 'hidden',
    width: 180,
    },
    weeklySoundtrackIcon: {
    height: 180,
    width: 180,
    borderRadius: 10,
    },
    weeklySoundtrackDescription: {
    fontSize: 16,
    textAlign: 'left',
    textAlignVertical: 'top',
    overflow: 'wrap',
    color: 'white',
    },
});