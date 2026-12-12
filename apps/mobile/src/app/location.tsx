import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/tandrust/icons';
import { C, F } from '@/constants/tandrust';
import { useAppState } from '@/state/app-state';

// First-launch screen (prototype "perm"). Sample only: "Allow" pretends GPS found
// Gulberg III. The real app asks the phone for permission here (brief 012).
export default function LocationPermissionScreen() {
  const { setLocation, setLocationChosen, setLocationSheetOpen, showToast } = useAppState();

  const allow = () => {
    setLocation('gulberg');
    setLocationChosen(true);
    router.replace('/');
    showToast('Location found: Gulberg III, Lahore');
  };

  const enterMyself = () => {
    // Home stays behind the sheet; the customer picks an area there.
    setLocationChosen(true);
    router.replace('/');
    setLocationSheetOpen(true);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.body}>
        <View style={styles.icon}>
          <Icon name="pin" size={54} color={C.primary} />
        </View>
        <Text style={styles.h1} accessibilityRole="header">
          Find juice near you
        </Text>
        <Text style={styles.text}>
          Tandrust uses your location to show stores that deliver to you. You can change the address any time.
        </Text>
        <Pressable
          style={({ pressed }) => [styles.btn, { marginTop: 10 }, pressed && { opacity: 0.85 }]}
          onPress={allow}
          accessibilityRole="button">
          <Text style={styles.btnText}>Allow location</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.btn, styles.btnSec, pressed && { opacity: 0.85 }]}
          onPress={enterMyself}
          accessibilityRole="button">
          <Text style={[styles.btnText, { color: C.primary }]}>Enter address myself</Text>
        </Pressable>
        <Text style={styles.disc}>
          Sample app: Allow sets Gulberg III as if found by GPS. In the real app the phone asks for permission next.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  body: { flex: 1, justifyContent: 'center', paddingHorizontal: 18, gap: 14 },
  icon: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: C.tint,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  h1: { fontFamily: F.head, fontSize: 24, color: C.ink, textAlign: 'center' },
  text: { fontFamily: F.body, fontSize: 15, lineHeight: 22, color: C.muted, textAlign: 'center' },
  disc: { fontFamily: F.body, fontSize: 11, color: C.muted, textAlign: 'center' },
  btn: {
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  btnSec: { backgroundColor: C.tint },
  btnText: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
});
