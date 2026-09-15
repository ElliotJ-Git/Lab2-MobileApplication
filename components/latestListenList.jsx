import {View, Text, StyleSheet } from 'react-native';

export function LatestListenList() {
  return (
    <View style={styles.latestListenContainer}>
      {LatestListenData.map((item, index) => (
        <LatestListen key={index} title={item.title} color={item.color} />
      ))}
    </View>
  );
}

function LatestListen({ title, color }) {
  return (
    <View style={[styles.latestListenFormat]}>
      <Text style={[styles.latestListenIcon, { backgroundColor: color }]}></Text>
      <Text style={[styles.latestListen]}>
        {title}
      </Text>
    </View>
  );
}

const LatestListenData = [
  { title: 'SPIT IN MY FACE! Radio', color: '#FDE54F' },
  { title: 'daylist', color: '#255CAF' },
  { title: 'Liked Songs', color: '#7564E8' },
  { title: 'Another Dance Radio', color: '#96EFB5' },
  { title: 'Cinder >:)', color: '#743514' },
  { title: 'PHTHALO', color: '#003226' },
  { title: 'Chill Out Dude', color: '#FEA4C0' },
  { title: 'Cobalt', color: '#85945D' },
];

const styles = StyleSheet.create({
    latestListenContainer: {
    marginTop: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
  },
  latestListen: {
    fontSize: 16,
    textAlign: 'center',
    textAlignVertical: 'center',
    overflow: 'wrap',
    color: 'white',
    backgroundColor: '#333333',
    borderRadius: 10,
    width: '70%',
    },
  latestListenFormat: {
    backgroundColor: '#333333',    
    borderRadius: 10,
    height: '30%',
    marginBottom: 10,
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  latestListenIcon: {
    width: 50,
    height: '100%',
    borderRadius: 10,
  },
});