import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { C, F } from '@/constants/tandrust';

import { LocationHeader } from './location-header';

// Temporary tab screen until the matching prototype screen is converted.
export function PlaceholderScreen({ title }: { title: string }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <LocationHeader />
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.muted}>Not converted from the HTML prototype yet.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  body: { paddingHorizontal: 18, paddingTop: 16 },
  title: { fontFamily: F.head, fontSize: 20, color: C.ink, marginBottom: 4 },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
});
