import { Pressable, StyleSheet, Text, View } from 'react-native';

import { C, F } from '@/constants/tandrust';

import { Glass } from './icons';

/** Grey placeholder rows shown while a list loads. */
export function SkeletonRows({ count = 4, height = 88 }: { count?: number; height?: number }) {
  return (
    <View style={{ gap: 12 }} accessibilityLabel="Loading" accessibilityRole="progressbar">
      {Array.from({ length: count }, (_, i) => (
        <View key={i} style={[styles.skeleton, { height }]} />
      ))}
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Could not load</Text>
      <Text style={styles.muted}>{message}</Text>
      <Pressable style={styles.btn} onPress={onRetry} accessibilityRole="button">
        <Text style={styles.btnText}>Try again</Text>
      </Pressable>
    </View>
  );
}

export function EmptyState({
  title,
  message,
  action,
  onAction,
}: {
  title: string;
  message: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.center}>
      <Glass color={C.primary} size={90} />
      <Text style={[styles.title, { marginTop: 12 }]}>{title}</Text>
      <Text style={styles.muted}>{message}</Text>
      {action && onAction ? (
        <Pressable style={styles.btn} onPress={onAction} accessibilityRole="button">
          <Text style={styles.btnText}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: { borderRadius: 18, backgroundColor: C.tint },
  center: { alignItems: 'center', paddingTop: 48, paddingHorizontal: 18 },
  title: { fontFamily: F.head, fontSize: 18, color: C.ink, textAlign: 'center' },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted, textAlign: 'center', marginTop: 6 },
  btn: {
    marginTop: 16,
    minHeight: 50,
    alignSelf: 'stretch',
    borderRadius: 16,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  btnText: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
});
