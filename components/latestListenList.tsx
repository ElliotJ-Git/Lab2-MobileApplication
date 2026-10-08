import {View, Text, StyleSheet } from 'react-native';

type LatestListenItem = {
  key: number;
  title: string;
  color: string;
};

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

export function LatestListenList() {
  return (
    <View style={styles.latestListenContainer}>
      {LatestListenData.map((item) => (
        <LatestListen key={item.key} title={item.title} color={item.color} />
      ))}
    </View>
  );
}

function LatestListen({ title, color }: LatestListenItem) {
  return (
    <View style={[styles.latestListenFormat]}>
      <View style={[styles.latestListenIcon, { backgroundColor: color }]}/>
      <Text style={[styles.latestListen]}> {title} </Text>
    </View>
  );
}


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
    flexWrap: 'wrap',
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