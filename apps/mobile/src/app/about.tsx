import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/tandrust/icons';
import { C, F } from '@/constants/tandrust';
import { DISCLAIMER } from '@/data/tandrust';

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/account'));

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 18, paddingTop: 8, paddingBottom: 24 }}>
        <Pressable style={styles.round} onPress={goBack} accessibilityRole="button" accessibilityLabel="Back">
          <Icon name="back" color={C.ink} />
        </Pressable>
        <Text style={styles.h1} accessibilityRole="header">
          About Tandrust
        </Text>
        <Text style={styles.body}>
          Juice-only delivery in Lahore. Cash on delivery. Nutrition numbers are general information only.
        </Text>
        <View style={{ height: 10 }} />
        <Text style={styles.disc}>{DISCLAIMER}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  h1: { fontFamily: F.head, fontSize: 20, color: C.ink, marginTop: 14, marginBottom: 6 },
  body: { fontFamily: F.body, fontSize: 15, lineHeight: 22, color: C.ink },
  disc: { fontFamily: F.body, fontSize: 11, lineHeight: 15, color: C.muted },
});
