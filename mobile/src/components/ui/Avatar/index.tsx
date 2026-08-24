import { Image } from 'expo-image';
import { useMemo } from 'react';
import { Text, View } from 'react-native';

import { useTheme } from '@/theme';

import { createAvatarStyles, getInitials } from './Avatar.styles';
import type { AvatarProps } from './Avatar.types';

export function Avatar({ name, uri, size = 'md' }: AvatarProps) {
  const theme = useTheme();
  const styles = useMemo(() => createAvatarStyles(theme, size), [theme, size]);

  if (uri) {
    return (
      <View style={styles.root} accessibilityLabel={name}>
        <Image source={{ uri }} style={styles.image} contentFit="cover" />
      </View>
    );
  }

  return (
    <View style={styles.root} accessibilityLabel={name}>
      <Text style={styles.initials}>{getInitials(name)}</Text>
    </View>
  );
}
