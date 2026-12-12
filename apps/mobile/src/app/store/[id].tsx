import { router, useLocalSearchParams } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Glass, Icon } from '@/components/tandrust/icons';
import { CartButton } from '@/components/tandrust/location-header';
import { EmptyState, ErrorState, SkeletonRows } from '@/components/tandrust/query-states';
import { Tag } from '@/components/tandrust/store-tags';
import { ViewCartBar } from '@/components/tandrust/view-cart-bar';
import { C, F } from '@/constants/tandrust';
import { useStoreMenu } from '@/data/stores';
import { rs, type Juice } from '@/data/tandrust';
import { useAppState } from '@/state/app-state';

const PAD = 18;

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/stores'));

export default function StoreScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { location } = useAppState();
  const q = useStoreMenu(id ?? '', location);
  const insets = useSafeAreaInsets();

  const topBar = (
    <View style={styles.topBar}>
      <Pressable style={styles.round} onPress={goBack} accessibilityRole="button" accessibilityLabel="Back">
        <Icon name="back" color={C.ink} />
      </Pressable>
      <CartButton />
    </View>
  );

  if (q.status !== 'success' || q.data === null) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        {topBar}
        <View style={{ paddingHorizontal: PAD, paddingTop: 12 }}>
          {q.status === 'loading' ? (
            <SkeletonRows count={5} />
          ) : q.status === 'error' ? (
            <ErrorState message={q.message} onRetry={q.retry} />
          ) : (
            <EmptyState
              title="Store not found"
              message="This store may have been removed."
              action="See stores"
              onAction={() => router.replace('/stores')}
            />
          )}
        </View>
      </SafeAreaView>
    );
  }

  const { store: s, juices } = q.data;
  const distance = 'distanceKm' in s ? s.distanceKm : null;

  const header = (
    <View style={{ paddingHorizontal: PAD }}>
      <View style={[styles.hero, { backgroundColor: s.color + '30' }]}>
        <Icon name="store" size={56} color={C.ink} />
      </View>
      <Text style={styles.h1}>{s.name}</Text>
      <Text style={[styles.muted, { marginTop: 4, marginBottom: 8 }]}>
        {s.time} · {rs(s.fee)} delivery · Min order {rs(s.min)} · Delivers within {s.radius} km
      </Text>
      <View style={[styles.tags, { marginBottom: 10 }]}>
        <Tag label={`${s.rating} rating`} tone="green" />
        {distance !== null && <Tag label={`About ${distance} km away`} tone="grey" />}
      </View>
      {s.status === 'busy' && (
        <View style={[styles.notice, { backgroundColor: C.tint }]}>
          <Text style={styles.noticeText}>This store is busy. Orders may take longer.</Text>
        </View>
      )}
      {s.status === 'closed' && (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>Closed now. Opens at 11 am.</Text>
        </View>
      )}
      <Text style={styles.h2}>Menu</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      {topBar}
      <FlatList
        data={juices}
        keyExtractor={(j) => String(j.id)}
        renderItem={({ item }) => <MenuRow juice={item} />}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <Text style={[styles.muted, { textAlign: 'center', padding: 30 }]}>
            This store has no juices on its menu yet.
          </Text>
        }
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        contentContainerStyle={{ paddingBottom: 32 }}
      />
      <ViewCartBar bottomInset={insets.bottom} />
    </SafeAreaView>
  );
}

function MenuRow({ juice: j }: { juice: Juice }) {
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/juice/[id]', params: { id: String(j.id) } })}
      accessibilityRole="button"
      accessibilityLabel={`${j.name}, ${rs(j.price)}, ${j.kcal} kcal. ${j.desc}`}
      style={({ pressed }) => [styles.card, { opacity: pressed ? 0.85 : 1 }]}>
      <View style={[styles.tile, { backgroundColor: j.color + '30' }]}>
        <Glass color={j.color} size={78 * 0.8} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={styles.name}>{j.name}</Text>
        <Text style={[styles.muted, { fontSize: 12 }]} numberOfLines={2}>
          {j.desc}
        </Text>
        <View style={styles.rowBetween}>
          <Text style={styles.price}>{rs(j.price)}</Text>
          <Tag label={`${j.kcal} kcal`} tone="green" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: PAD,
    paddingTop: 8,
  },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: { height: 120, borderRadius: 20, marginVertical: 12, alignItems: 'center', justifyContent: 'center' },
  h1: { fontFamily: F.head, fontSize: 22, color: C.ink },
  h2: { fontFamily: F.head, fontSize: 16, color: C.ink, marginTop: 8, marginBottom: 8 },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  notice: {
    padding: 12,
    marginBottom: 10,
    borderRadius: 14,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
  },
  noticeText: { fontFamily: F.bodyBold, fontSize: 13, color: C.ink },
  card: {
    marginHorizontal: PAD,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    backgroundColor: C.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.line,
  },
  tile: { width: 78, height: 78, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  name: { fontFamily: F.head, fontSize: 14, color: C.ink },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  price: { fontFamily: F.bodyBold, fontSize: 15, color: C.ink },
});
