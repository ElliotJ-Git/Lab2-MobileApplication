// Imports
import {View, Text, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { useMemo } from 'react';
import { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';

// Item type object
type WeeklySoundtrackItem = {
    key: number;
    title: string;
    description: string;
    color: string;
    accent: string;
};

// Soundtrack data
const weeklySoundtracks: WeeklySoundtrackItem[] = [
    { key: 1, title: 'Chill Happy Mix', description: 'Chill Happy music for you. Also try pop, indie, easy listening and more.', color: '#1B2A41', accent: '#4a78b0' },
    { key: 2, title: 'Alternative Pop Mix', description: 'Alternative Pop music for you. Also try indie, electro and more.', color: '#3D3200', accent: '#8a7410' },
    { key: 3, title: 'Garage Mix', description: 'Garage music for you. Also try rock, punk and more.', color: '#0D2B55', accent: '#1a64d6' },
];

// Weekly Soundtracks component
export function WeeklySoundtracks() {
    const { colors } = useTheme();
    const styles = useMemo(() => makeStyles(colors), [colors]);
    const { width } = useWindowDimensions();
    const size = width * 0.4;

    return (
    <View style={styles.container}>
        <Text style={styles.sectionTitle}> Soundtrack your Tuesday afternoon</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {weeklySoundtracks.map((item) => (
                <WeeklySoundtrack key={item.key} title={item.title} description={item.description} color={item.color} accent={item.accent} />
            ))}
        </ScrollView>
    </View>
  );
}

// Weekly Soundtrack card component
function WeeklySoundtrack({ title, description, color, accent }: WeeklySoundtrackItem) {
    const { colors } = useTheme();
    const styles = useMemo(() => makeStyles(colors), [colors]);
    
    const { width } = useWindowDimensions();
    const size = width * 0.4;
    
    return (
    <View style={[styles.card, { width: size }]}>
        <View style={[styles.art, { width: size, height: size, backgroundColor: color }]}>
            <View style={[styles.titleWrap, { borderLeftColor: accent }]} >
                <Text style={[styles.artTitle]}> {title} </Text>
            </View>
            <View style={[styles.strip, { backgroundColor: accent }]} />
        </View>
        <Text style={[styles.description]} numberOfLines={2}>
            {description}
        </Text>
    </View>
    );
}

// Stylesheet
const makeStyles = (colors: Colors) => StyleSheet.create({
    container: {
        marginTop: 32,
    },
    sectionTitle: {
        color: colors.text,
        fontSize: 18,
        fontWeight: '700',
        letterSpacing: 0.5,
        marginBottom: 14,
    },
    card: {
        marginRight: 16,
    },
    art: {
        borderRadius: 6,
        overflow: 'hidden',
        justifyContent: 'flex-end',
    },
    titleWrap: {
        paddingLeft: 14,
        borderLeftWidth: 5,
        marginBottom: 16,
        width: '90%',
    },
    artTitle: {
        color: colors.text,
        fontSize: 16,
        fontWeight: '700',
        lineHeight: 22,
        marginLeft: -6,
    },
    strip: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 6,
    },
    description: {
        color: colors.description,
        fontSize: 13,
        marginTop: 8,
    },
});
