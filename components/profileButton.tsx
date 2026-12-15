// Imports
import { Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';

// Props type
type ProfileButtonProps = {
  size?: number;
};

// ProfileButton component
export function ProfileButton({ size = 36 }: ProfileButtonProps) {
  const { colors } = useTheme();
  const navigation = useNavigation<any>();

  return (
    <Pressable
      onPress={() => navigation.navigate('Profile')}
      hitSlop={8}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.profile,
      }}
    />
  );
}