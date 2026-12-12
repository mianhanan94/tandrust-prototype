import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { C, F } from '@/constants/tandrust';
import { useAppState } from '@/state/app-state';

import { Icon } from './icons';

/** App-wide toast, rendered once in the root layout (prototype .toast). */
export function Toast() {
  const { toast } = useAppState();
  const insets = useSafeAreaInsets();
  if (!toast) return null;
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { top: insets.top + 8 }]}>
      <Animated.View
        key={toast}
        entering={FadeInUp.duration(250)}
        exiting={FadeOut.duration(150)}
        style={styles.toast}
        accessibilityRole="alert"
        accessibilityLiveRegion="polite">
        <Icon name="check" size={20} color={C.onPrimary} />
        <Text style={styles.text}>{toast}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    marginHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 14,
    borderRadius: 14,
    backgroundColor: C.ink,
  },
  text: { fontFamily: F.bodyBold, fontSize: 14, color: C.onPrimary, flexShrink: 1 },
});
