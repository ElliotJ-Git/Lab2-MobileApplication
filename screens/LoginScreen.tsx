// Imports
import { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { ThemeToggle } from '../components/themeToggle';

// LoginScreen component
export default function LoginScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const { login } = useAuth();
  const [name, setName] = useState('');

  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        <ThemeToggle />
      </View>

      <View style={styles.center}>
        <Ionicons name="star-outline" size={72} color={colors.green} />
        <Text style={styles.heading}>Log in to Spotify</Text>

        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Username"
          placeholderTextColor={colors.subtext}
          autoCapitalize="none"
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor={colors.subtext}
          secureTextEntry
          style={styles.input}
        />

        <Pressable style={styles.loginButton} onPress={() => login(name)}>
          <Text style={styles.loginText}>Log in</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Stylesheet
const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.bg, padding: 16 },
    topBar: { alignItems: 'flex-end' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 14 },
    heading: { color: colors.text, fontSize: 28, fontWeight: '700', marginBottom: 12 },
    input: {
      width: '100%',
      backgroundColor: colors.title,
      color: colors.text,
      borderRadius: 6,
      paddingHorizontal: 16,
      paddingVertical: 14,
      fontSize: 16,
    },
    loginButton: {
      width: '100%',
      backgroundColor: colors.green,
      borderRadius: 30,
      paddingVertical: 14,
      alignItems: 'center',
      marginTop: 8,
    },
    loginText: { color: colors.black, fontSize: 16, fontWeight: '700' },
  });