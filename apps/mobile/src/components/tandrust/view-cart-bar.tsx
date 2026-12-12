import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { C, F } from '@/constants/tandrust';
import { rs } from '@/data/tandrust';
import { useAppState } from '@/state/app-state';

/** "View cart" bar shown at the bottom of browse screens while the cart has items. */
export function ViewCartBar({ bottomInset = 0 }: { bottomInset?: number }) {
  const { cartCount, cartSubtotal } = useAppState();
  if (!cartCount) return null;
  const label = `View cart · ${cartCount} item${cartCount > 1 ? 's' : ''}`;
  return (
    <View style={[styles.wrap, { paddingBottom: bottomInset + 10 }]}>
      <Pressable
        onPress={() => router.push('/cart')}
        accessibilityRole="button"
        accessibilityLabel={`${label}, ${rs(cartSubtotal)}`}
        style={({ pressed }) => [styles.btn, pressed && { opacity: 0.85 }]}>
        <Text style={styles.text}>{label}</Text>
        <Text style={styles.text}>{rs(cartSubtotal)}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 18, paddingTop: 10, backgroundColor: C.bg },
  btn: {
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: C.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  text: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
});
