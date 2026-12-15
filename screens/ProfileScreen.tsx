// Imports
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { ThemeToggle } from '../components/themeToggle';
import { useMemo } from 'react';
import { Colors } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '@react-navigation/native';

type IconName = keyof typeof Ionicons.glyphMap;

// Menu items
const MENU: { label: string; icon: IconName }[] = [
    { label: 'Listening stats', icon: 'stats-chart-outline' },
    { label: 'Recents', icon: 'time-outline' },
    { label: 'Your Updates', icon: 'megaphone-outline' },
    { label: 'Settings and privacy', icon: 'settings-outline' },
];

// ProfileScreen component
export default function ProfileScreen() {
    const { colors } = useTheme();
    const styles = useMemo(() => makeStyles(colors), [colors]);
    const { user, logout } = useAuth();
    const navigation = useNavigation<any>();

    return (
        <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        >
        <View style={styles.topBar}>
            <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.backButton}>
                <Ionicons name="chevron-back" size={22} color={colors.text} />
            </Pressable>
            <ThemeToggle />
        </View>
        <View style={styles.accountCard}>
            <Pressable style={styles.accountRow}>
            <View style={styles.avatarLarge} />
            <View>
            <Text style={styles.name}>{user}</Text>
            <Text style={styles.subtext}>View profile</Text>
            </View>
            </Pressable>
            <View style={styles.divider} />
            <Pressable style={styles.accountRow}>
            <View style={styles.plusCircleSmall}>
                <Ionicons name="add" size={20} color={colors.subtext} />
            </View>
            <View>
                <Text style={styles.addAccount}>Add account</Text>
                <Text style={styles.subtext}>Add a child or someone else</Text>
            </View>
            </Pressable>
        </View>

        {MENU.map(({ label, icon }) => (
            <Pressable key={label} style={styles.menuRow}>
            <Ionicons name={icon} size={26} color={colors.text} />
            <Text style={styles.menuLabel}>{label}</Text>
            </Pressable>
        ))}

        <Pressable style={styles.menuRow} onPress={logout}>
            <Ionicons name="log-out-outline" size={26} color={colors.text} />
            <Text style={styles.menuLabel}>Log out</Text>
        </Pressable>

        <View style={styles.circlesRow}>
            <Pressable style={styles.circleItem}>
            <View style={styles.activityRing}>
                <View style={styles.activityAvatar} />
            </View>
            <Text style={styles.circleLabel}>Activity</Text>
            <Text style={styles.circleSub}>Turn on</Text>
            </Pressable>
            <Pressable style={styles.circleItem}>
            <View style={styles.inviteCircle}>
                <Ionicons name="add" size={28} color={colors.text} />
            </View>
            <Text style={styles.circleLabel}>Invite friends</Text>
            </Pressable>
        </View>

        <View style={styles.messagesHeader}>
            <Pressable style={styles.messagesTitleRow}>
            <Text style={styles.messagesTitle}>Messages</Text>
            <Ionicons name="chevron-forward" size={22} color={colors.text} />
            </Pressable>
            <Pressable>
            <Ionicons name="create-outline" size={26} color={colors.subtext} />
            </Pressable>
        </View>
        <Text style={styles.subtext}>Share what you love with friends, right on Spotify.</Text>

        <Pressable style={styles.newMessageRow}>
            <View style={styles.newMessageIcon}>
            <Ionicons name="create-outline" size={26} color={colors.subtext} />
            </View>
            <Text style={styles.newMessageLabel}>New message</Text>
        </Pressable>
        </ScrollView>
    );
}

// Stylesheet
const makeStyles = (colors: Colors) => StyleSheet.create({
    screen: { 
        flex: 1, 
        backgroundColor: colors.panel 
    },
    content: { 
        padding: 16, 
        paddingBottom: 48 
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    backButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.title,
        alignItems: 'center',
        justifyContent: 'center',
    },
    accountCard: {
        backgroundColor: colors.title,
        borderRadius: 8,
        marginBottom: 12,
        overflow: 'hidden',
    },
    accountRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        padding: 12,
    },
    divider: { height: 1, 
        backgroundColor: '#3a3a3a' 
    },
    avatarLarge: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.profile,
    },
    name: { 
        color: colors.text, 
        fontSize: 22, 
        fontWeight: '700' 
    },
    subtext: { 
        color: colors.subtext, 
        fontSize: 15 
    },
    plusCircleSmall: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#3a3a3a',
        alignItems: 'center',
        justifyContent: 'center',
    },
    addAccount: { 
        color: colors.text, 
        fontSize: 18, fontWeight: 
        '600' 
    },
    menuRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        paddingVertical: 18,
    },
    menuLabel: { 
        color: colors.text, 
        fontSize: 18 
    },
    circlesRow: { 
        flexDirection: 'row', 
        gap: 24, 
        marginTop: 8, 
        marginBottom: 24 
    },
    circleItem: { 
        alignItems: 'center', 
        width: 80 
    },
    activityRing: {
        width: 68,
        height: 68,
        borderRadius: 34,
        borderWidth: 2,
        borderColor: colors.subtext,
        alignItems: 'center',
        justifyContent: 'center',
    },
    activityAvatar: {
        width: 58,
        height: 58,
        borderRadius: 29,
        backgroundColor: colors.profile,
    },
    inviteCircle: {
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: colors.title,
        alignItems: 'center',
        justifyContent: 'center',
    },
    circleLabel: { 
        color: colors.text, 
        fontSize: 14, 
        marginTop: 8, 
        textAlign: 'center' 
    },
    circleSub: { 
        color: colors.subtext, 
        fontSize: 14, 
        textAlign: 'center' 
    },
    messagesHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 14,
    },
    messagesTitleRow: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        gap: 6 
    },
    messagesTitle: { 
        color: colors.text, 
        fontSize: 22, 
        fontWeight: '700' 
    },
    newMessageRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
        marginTop: 24,
    },
    newMessageIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.title,
        alignItems: 'center',
        justifyContent: 'center',
    },
    newMessageLabel: { 
        color: colors.text, 
        fontSize: 16 
    },
});