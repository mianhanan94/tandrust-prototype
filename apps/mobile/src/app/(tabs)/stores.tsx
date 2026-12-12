import { router } from 'expo-router';
import type { ReactElement } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/tandrust/icons';
import { LocationHeader } from '@/components/tandrust/location-header';
import { EmptyState, ErrorState, SkeletonRows } from '@/components/tandrust/query-states';
import { Tag } from '@/components/tandrust/store-tags';
import { ViewCartBar } from '@/components/tandrust/view-cart-bar';
import { C, F } from '@/constants/tandrust';
import { useNearbyStores, type NearbyStore } from '@/data/stores';
import { rs } from '@/data/tandrust';
import { useAppState } from '@/state/app-state';

const PAD = 18;

export default function StoresScreen() {
  const { location, setLocationSheetOpen } = useAppState();
  const q = useNearbyStores(location);

  const header = (
    <>
      <LocationHeader />
      <View style={styles.titleWrap}>
        <Text style={styles.h1}>Stores near you</Text>
        <Text style={styles.muted}>Only stores that deliver to your address are shown.</Text>
      </View>
    </>
  );

  let body: ReactElement | null = null;
  if (q.status === 'loading') body = <SkeletonRows />;
  else if (q.status === 'error') body = <ErrorState message={q.message} onRetry={q.retry} />;
  else if (q.data.length === 0)
    body = (
      <EmptyState
        title="No stores deliver here yet"
        message="Each store delivers within its own radius. Try another address."
        action="Change location"
        onAction={() => setLocationSheetOpen(true)}
      />
    );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <FlatList
        data={q.status === 'success' ? q.data : []}
        keyExtractor={(s) => s.id}
        renderItem={({ item }) => <StoreRow store={item} />}
        ListHeaderComponent={header}
        ListEmptyComponent={body ? <View style={{ paddingHorizontal: PAD }}>{body}</View> : undefined}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
      <ViewCartBar />
    </SafeAreaView>
  );
}

function StoreRow({ store: s }: { store: NearbyStore }) {
  const closed = s.status === 'closed';
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/store/[id]', params: { id: s.id } })}
      accessibilityRole="button"
      accessibilityLabel={`${s.name}, ${s.rating} rating, ${s.time}, ${rs(s.fee)} delivery${
        s.status === 'busy' ? ', busy' : closed ? ', closed' : ''
      }`}
      style={({ pressed }) => [styles.card, { opacity: closed ? 0.6 : pressed ? 0.85 : 1 }]}>
      <View style={[styles.logo, { backgroundColor: s.color + '30' }]}>
        <Icon name="store" size={30} color={C.ink} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={styles.name} numberOfLines={1}>
          {s.name}
        </Text>
        <Text style={[styles.muted, { fontSize: 12, marginVertical: 2 }]}>
          {s.time} · {rs(s.fee)} delivery · Min {rs(s.min)}
        </Text>
        <View style={styles.tags}>
          <Tag label={`${s.rating} rating`} tone="green" />
          {s.status === 'busy' && <Tag label="Busy, longer wait" />}
          {closed && <Tag label="Closed, opens 11 am" tone="grey" />}
          <Tag label={`About ${s.distanceKm} km`} tone="grey" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  titleWrap: { paddingHorizontal: PAD, paddingTop: 10, paddingBottom: 12 },
  h1: { fontFamily: F.head, fontSize: 20, color: C.ink, marginBottom: 4 },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  card: {
    marginHorizontal: PAD,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    minHeight: 88,
    backgroundColor: C.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.line,
  },
  logo: { width: 64, height: 64, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  name: { fontFamily: F.head, fontSize: 15, color: C.ink },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
});
