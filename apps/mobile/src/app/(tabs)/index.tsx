import { router } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Glass, Icon } from '@/components/tandrust/icons';
import { LocationHeader } from '@/components/tandrust/location-header';
import { ViewCartBar } from '@/components/tandrust/view-cart-bar';
import { C, F } from '@/theme';
import {
  GOALS,
  JUICES,
  matchesGoal,
  rs,
  storeById,
  storesNear,
  type Goal,
  type Juice,
} from '@/data/tandrust';
import { useAppState } from '@/state/app-state';

const PAD = 18;
const GAP = 12;

export default function HomeScreen() {
  const { location, setLocationSheetOpen } = useAppState();
  const { width } = useWindowDimensions();
  const [query, setQuery] = useState('');
  const [goal, setGoal] = useState<Goal>('');

  const nearIds = storesNear(location).map((s) => s.id);
  const list = JUICES.filter(
    (j) =>
      nearIds.includes(j.store) &&
      matchesGoal(j, goal) &&
      j.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const slideW = (width - PAD * 2) * 0.82;
  const cardW = (width - PAD * 2 - GAP) / 2;

  const header = (
    <LocationHeader>
      <View style={styles.search}>
        <Icon name="search" color={C.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search juices or stores"
          placeholderTextColor={C.muted}
          accessibilityLabel="Search juices"
          style={styles.searchInput}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
      </View>
    </LocationHeader>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 24 }}>
        {header}

        {nearIds.length === 0 ? (
          <View style={styles.empty}>
            <Glass color={C.primary} size={90} />
            <Text style={[styles.h2, { fontSize: 18, marginTop: 12 }]}>No stores deliver here yet</Text>
            <Text style={[styles.muted, { textAlign: 'center', marginTop: 6 }]}>
              Each store delivers within its own radius. Try another address.
            </Text>
            <Pressable style={[styles.btn, { marginTop: 16 }]} onPress={() => setLocationSheetOpen(true)}>
              <Text style={styles.btnText}>Change location</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {/* Promo slider */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              snapToInterval={slideW + 10}
              decelerationRate="fast"
              contentContainerStyle={{ paddingHorizontal: PAD, gap: 10, paddingBottom: 4 }}
              style={{ marginTop: 10 }}>
              <View style={[styles.promo, { width: slideW, backgroundColor: C.primary }]}>
                <View style={{ flexShrink: 1 }}>
                  <Text style={styles.promoTitle}>Fresh pressed,{'\n'}at your door</Text>
                  <Text style={styles.promoSub}>Pay cash on delivery</Text>
                </View>
                <Glass color={C.onPrimary} size={64} />
              </View>
              <View style={[styles.promo, { width: slideW, backgroundColor: C.accent }]}>
                <View style={{ flexShrink: 1 }}>
                  <Text style={styles.promoTitle}>Build your{'\n'}own juice</Text>
                  <Pressable style={[styles.chip, styles.tryIt]} onPress={() => router.push('/build')}
                    accessibilityRole="button"
                    accessibilityLabel="Build your own juice. Try it">
                    <Text style={[styles.chipText, { color: C.accent }]}>Try it</Text>
                  </Pressable>
                </View>
                <Glass color={C.onPrimary} size={64} />
              </View>
            </ScrollView>

            {/* Goal filters */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: PAD, paddingVertical: 12, gap: 10 }}>
              {GOALS.map((g) => {
                const on = goal === g.key;
                return (
                  <Pressable
                    key={g.key || 'all'}
                    onPress={() => setGoal(g.key)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: on }}
                    style={[styles.chip, on && styles.chipOn]}>
                    <Text style={[styles.chipText, on && { color: C.onPrimary }]}>{g.label}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* Juices near you */}
            <View style={{ paddingHorizontal: PAD }}>
              <View style={[styles.rowBetween, { marginBottom: 10 }]}>
                <Text style={[styles.h2, { fontSize: 17 }]}>Juices near you</Text>
                <Pressable style={{ minHeight: 44, justifyContent: 'center' }} onPress={() => router.navigate('/stores')}>
                  <Text style={[styles.muted, { fontFamily: F.bodyBold, color: C.primary }]}>See stores</Text>
                </Pressable>
              </View>
              {list.length ? (
                <View style={styles.grid}>
                  {list.map((j) => (
                    <JuiceCard key={j.id} juice={j} width={cardW} />
                  ))}
                </View>
              ) : (
                <Text style={[styles.muted, { textAlign: 'center', padding: 30 }]}>No juices match.</Text>
              )}
            </View>
          </>
        )}
      </ScrollView>
      <ViewCartBar />
    </SafeAreaView>
  );
}

function JuiceCard({ juice: j, width }: { juice: Juice; width: number }) {
  const store = storeById(j.store);
  const closed = store.status === 'closed';
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/juice/[id]', params: { id: String(j.id) } })}
      accessibilityRole="button"
      accessibilityLabel={`${j.name}, ${store.name}, ${rs(j.price)}, ${j.kcal} kcal`}
      style={({ pressed }) => [styles.card, { width, opacity: closed ? 0.55 : pressed ? 0.85 : 1 }]}>
      <View style={[styles.tile, { backgroundColor: j.color + '30' }]}>
        <Glass color={j.color} size={96 * 0.8} />
      </View>
      <Text style={styles.juiceName}>{j.name}</Text>
      <Text style={[styles.muted, { fontSize: 12 }]}>{store.name}</Text>
      <View style={[styles.rowBetween, { marginTop: 6 }]}>
        <Text style={styles.price}>{rs(j.price)}</Text>
        <View style={styles.tagG}>
          <Text style={styles.tagGText}>{j.kcal} kcal</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  h2: { fontFamily: F.head, color: C.ink },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: C.card,
    borderWidth: 1.5,
    borderColor: C.line,
    paddingHorizontal: 14,
  },
  searchInput: { flex: 1, minHeight: 44, fontFamily: F.body, fontSize: 15, color: C.ink },
  promo: {
    minHeight: 104,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  promoTitle: { fontFamily: F.head, fontSize: 18, lineHeight: 22, color: C.onPrimary },
  promoSub: { fontFamily: F.body, fontSize: 12, color: C.onPrimary, marginTop: 4 },
  tryIt: { marginTop: 6, minHeight: 36, alignSelf: 'flex-start' },
  chip: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipOn: { backgroundColor: C.primary, borderColor: C.primary },
  chipText: { fontFamily: F.bodyBold, fontSize: 13, color: C.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  card: { backgroundColor: C.card, borderRadius: 18, borderWidth: 1, borderColor: C.line, padding: 8 },
  tile: { height: 96, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  juiceName: { fontFamily: F.head, fontSize: 14, lineHeight: 18, color: C.ink, marginTop: 8 },
  price: { fontFamily: F.bodyBold, fontSize: 15, color: C.ink },
  tagG: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: C.greenTagBg },
  tagGText: { fontFamily: F.bodyBold, fontSize: 11, color: C.greenTagText },
  empty: { alignItems: 'center', paddingHorizontal: PAD, paddingTop: 60 },
  btn: {
    minHeight: 50,
    borderRadius: 16,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    alignSelf: 'stretch',
  },
  btnText: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
});
