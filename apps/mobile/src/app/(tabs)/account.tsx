import { router } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GuestPrompt } from '@/components/tandrust/guest-prompt';
import { Icon, type IconName } from '@/components/tandrust/icons';
import { LocationHeader } from '@/components/tandrust/location-header';
import { C, F } from '@/constants/tandrust';
import { useAppState } from '@/state/app-state';

const PAD = 18;

export default function AccountScreen() {
  const { user, logOut, setLocationSheetOpen, showToast } = useAppState();

  if (!user) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        <LocationHeader />
        <GuestPrompt message="You can browse and fill your cart without an account. We ask you to log in at checkout." />
      </SafeAreaView>
    );
  }

  const confirmLogOut = () =>
    Alert.alert('Log out?', 'Your cart stays on this phone.', [
      { text: 'Stay logged in', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () => {
          logOut();
          router.navigate('/');
          showToast('Logged out');
        },
      },
    ]);

  const rows: { icon: IconName; label: string; onPress: () => void }[] = [
    { icon: 'pin', label: 'Saved addresses', onPress: () => setLocationSheetOpen(true) },
    {
      icon: 'phone',
      label: 'Contact support',
      // D-030: owners answer support for now; a call / WhatsApp link to their number comes once it is given.
      onPress: () => Alert.alert('Contact support', 'Support by call or WhatsApp is not set up in this sample app yet.'),
    },
    {
      icon: 'help',
      label: 'About Tandrust',
      onPress: () => router.push('/about'),
    },
    { icon: 'logout', label: 'Log out', onPress: confirmLogOut },
  ];

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <LocationHeader />
        <View style={{ paddingHorizontal: PAD, paddingTop: 10 }}>
          <View style={styles.profile}>
            <View style={styles.avatar}>
              <Icon name="user" size={30} color={C.onPrimary} />
            </View>
            <View style={{ flexShrink: 1 }}>
              <Text style={styles.name} numberOfLines={1}>
                {user.name}
              </Text>
              <Text style={styles.muted} numberOfLines={1}>
                {user.email}
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            {rows.map((r, i) => (
              <Pressable
                key={r.label}
                onPress={r.onPress}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.row,
                  i < rows.length - 1 && styles.divider,
                  pressed && { opacity: 0.7 },
                ]}>
                <View style={styles.rowLeft}>
                  <Icon name={r.icon} color={r.icon === 'logout' ? C.primary : C.ink} />
                  <Text style={[styles.rowText, r.icon === 'logout' && { color: C.primary }]}>{r.label}</Text>
                </View>
                <Icon name="chev" size={20} color={C.muted} />
              </Pressable>
            ))}
          </View>

          <Text style={styles.disc}>Support: for now our team answers directly. Sample app only.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { fontFamily: F.head, fontSize: 18, color: C.ink },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  card: { backgroundColor: C.card, borderRadius: 18, borderWidth: 1, borderColor: C.line, paddingHorizontal: 14 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 54 },
  divider: { borderBottomWidth: 1, borderBottomColor: C.line },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowText: { fontFamily: F.bodyBold, fontSize: 14, color: C.ink },
  disc: { fontFamily: F.body, fontSize: 11, color: C.muted, marginTop: 12 },
});
