import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { C, F } from '@/constants/tandrust';

import { Icon } from './icons';

/** Shown on Orders and Account to guests (D-034: browsing works without an account). */
export function GuestPrompt({ message }: { message: string }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.icon}>
        <Icon name="user" size={40} color={C.primary} />
      </View>
      <Text style={styles.title}>You are browsing as a guest</Text>
      <Text style={styles.muted}>{message}</Text>
      <Pressable style={styles.btn} onPress={() => router.push('/login')} accessibilityRole="button">
        <Text style={styles.btnText}>Log in or create account</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingTop: 50, paddingHorizontal: 28 },
  icon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: C.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: F.head, fontSize: 18, color: C.ink, marginTop: 14, textAlign: 'center' },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted, marginTop: 4, textAlign: 'center' },
  btn: {
    marginTop: 16,
    minHeight: 52,
    alignSelf: 'stretch',
    borderRadius: 16,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
});
