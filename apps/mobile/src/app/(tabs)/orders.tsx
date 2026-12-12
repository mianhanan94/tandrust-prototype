import { router } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GuestPrompt } from '@/components/tandrust/guest-prompt';
import { LocationHeader } from '@/components/tandrust/location-header';
import { EmptyState } from '@/components/tandrust/query-states';
import { Tag } from '@/components/tandrust/store-tags';
import { C, F } from '@/theme';
import { DELIVERED, STAGES, reorderLines } from '@/data/orders';
import { deliversTo } from '@/data/stores';
import { LOCATIONS, STORES, rs } from '@/data/tandrust';
import { useAppState, type Order } from '@/state/app-state';

const PAD = 18;

const storeName = (id: string) => STORES.find((s) => s.id === id)?.name ?? 'Store';
const track = (o: Order) => router.push({ pathname: '/order/[id]', params: { id: o.id } });
const isActive = (o: Order) => !o.cancelled && o.stage < DELIVERED;

export default function OrdersScreen() {
  const { user, orders, cart, setCartLines, location, setLocationSheetOpen } = useAppState();

  if (!user) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        <LocationHeader />
        <GuestPrompt message="Log in to see your orders and reorder." />
      </SafeAreaView>
    );
  }

  const active = orders.filter(isActive);

  const reorder = (o: Order) => {
    // Review finding 2026-12-13: reorder must not fill a cart the store cannot deliver.
    if (!deliversTo(o.storeId, location)) {
      Alert.alert(
        'Cannot reorder here',
        `${storeName(o.storeId)} does not deliver to ${LOCATIONS[location].name}. Change your location to reorder.`,
        [
          { text: 'OK', style: 'cancel' },
          { text: 'Change location', onPress: () => setLocationSheetOpen(true) },
        ],
      );
      return;
    }
    const { lines, missing, priceChanged } = reorderLines(o.items);
    const go = () => {
      setCartLines(lines);
      router.push('/cart');
      const notes = [
        missing.length ? `No longer on the menu: ${missing.join(', ')}.` : '',
        priceChanged ? 'Some prices have changed since this order.' : '',
      ].filter(Boolean);
      if (notes.length) Alert.alert('Some things changed', notes.join('\n'));
    };
    if (!lines.length) {
      Alert.alert('Cannot reorder', 'None of these juices are on the menu any more.');
      return;
    }
    if (!cart.length) return go();
    Alert.alert('Replace your cart?', 'Your cart will be replaced with the items from this order.', [
      { text: 'Keep my cart', style: 'cancel' },
      { text: 'Replace cart', style: 'destructive', onPress: go },
    ]);
  };

  const header = (
    <View>
      <LocationHeader />
      <View style={{ paddingHorizontal: PAD }}>
        <Text style={styles.h1}>Your orders</Text>
        {active.map((o) => (
          <Pressable
            key={o.id}
            onPress={() => track(o)}
            accessibilityRole="button"
            accessibilityLabel={`Order ${o.id} in progress: ${STAGES[o.stage]}. ${storeName(o.storeId)}, ${rs(o.total)}. Tap to track`}
            style={({ pressed }) => [styles.card, styles.activeCard, pressed && { opacity: 0.85 }]}>
            <View style={{ alignSelf: 'flex-start' }}>
              <Tag label="In progress" tone="green" />
            </View>
            <Text style={[styles.name, { marginTop: 6 }]}>{STAGES[o.stage]}</Text>
            <Text style={[styles.muted, { fontSize: 12 }]}>
              {storeName(o.storeId)} · {rs(o.total)} · Tap to track
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <EmptyState
            title="No orders yet"
            message="Your orders will show here."
            action="Browse juices"
            onAction={() => router.navigate('/')}
          />
        }
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        contentContainerStyle={{ paddingBottom: 24 }}
        renderItem={({ item: o }) => (
          <Pressable
            onPress={() => track(o)}
            accessibilityRole="button"
            accessibilityLabel={`Order ${o.id} from ${storeName(o.storeId)}, ${o.when}, ${rs(o.total)}. Open`}
            style={({ pressed }) => [styles.card, { marginHorizontal: PAD }, pressed && { opacity: 0.85 }]}>
            <View style={styles.rowBetween}>
              <Text style={styles.name}>{storeName(o.storeId)}</Text>
              <Text style={[styles.muted, { fontSize: 12 }]}>{o.when}</Text>
            </View>
            {o.lines.map((l, i) => (
              <Text key={i} style={[styles.muted, { marginTop: 4 }]}>
                {l}
              </Text>
            ))}
            <View style={[styles.rowBetween, { marginTop: 10 }]}>
              <View style={styles.row}>
                <Text style={styles.total}>{rs(o.total)}</Text>
                {o.cancelled ? (
                  <Tag label="Cancelled" tone="grey" />
                ) : o.stage === DELIVERED ? (
                  <Tag label="Delivered" tone="green" />
                ) : (
                  <Tag label="In progress" />
                )}
              </View>
              <Pressable
                onPress={() => reorder(o)}
                accessibilityRole="button"
                accessibilityLabel={`Reorder from ${storeName(o.storeId)}`}
                style={styles.chip}>
                <Text style={styles.chipText}>Reorder</Text>
              </Pressable>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  h1: { fontFamily: F.head, fontSize: 20, color: C.ink, marginTop: 10, marginBottom: 10 },
  name: { fontFamily: F.head, fontSize: 15, color: C.ink },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  total: { fontFamily: F.bodyBold, fontSize: 15, color: C.ink },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  card: { backgroundColor: C.card, borderRadius: 18, borderWidth: 1, borderColor: C.line, padding: 14 },
  activeCard: { borderWidth: 1.5, borderColor: C.accent, marginBottom: 12 },
  chip: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: { fontFamily: F.bodyBold, fontSize: 13, color: C.primary },
});
