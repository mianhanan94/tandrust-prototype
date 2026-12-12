import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { CustomizeSheet } from '@/components/tandrust/customize-sheet';
import { Icon } from '@/components/tandrust/icons';
import { C, F } from '@/theme';
import { byoLine } from '@/data/byo';
import { calc, defaultSelection, ticketLine, type Selection } from '@/data/customize';
import { deliversTo } from '@/data/stores';
import { JUICES, LOCATIONS, STORES, rs, type Juice } from '@/data/tandrust';
import { useAppState, type CartItem } from '@/state/app-state';

const PAD = 18;

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

export default function CartScreen() {
  const {
    cart,
    cartSubtotal: sub,
    cartStoreId,
    changeQty,
    removeLine,
    updateLine,
    user,
    location,
    setLocationSheetOpen,
    showToast,
  } = useAppState();
  const insets = useSafeAreaInsets();
  // The cart line being edited in the Customize sheet (review 2026-12-13, brief 005).
  const [editing, setEditing] = useState<{ index: number; juice: Juice; selection: Selection } | null>(null);

  const startEdit = (index: number, item: CartItem) => {
    if (item.kind !== 'menu') return;
    const juice = JUICES.find((j) => j.id === item.juiceId);
    if (juice) setEditing({ index, juice, selection: item.selection });
  };

  const saveEdit = () => {
    if (!editing) return;
    const { index, juice, selection } = editing;
    updateLine(index, {
      kind: 'menu',
      juiceId: juice.id,
      storeId: juice.store,
      qty: 1, // updateLine keeps the line's own quantity
      price: calc(juice, selection).price,
      line: ticketLine(juice, selection),
      selection,
    });
    setEditing(null);
    showToast('Cart updated');
  };
  const store = STORES.find((s) => s.id === cartStoreId);

  const topBar = (
    <View style={styles.topBar}>
      <Pressable style={styles.round} onPress={goBack} accessibilityRole="button" accessibilityLabel="Back">
        <Icon name="back" color={C.ink} />
      </Pressable>
      <Text style={styles.h1}>Your cart</Text>
    </View>
  );

  if (!cart.length || !store) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        {topBar}
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Icon name="bag" size={44} color={C.primary} />
          </View>
          <Text style={[styles.h2, { marginTop: 14 }]}>Your cart is empty</Text>
          <Text style={[styles.muted, { marginTop: 4 }]}>Pick a juice you like.</Text>
          <Pressable
            style={[styles.btn, { marginTop: 16, alignSelf: 'stretch' }]}
            onPress={() => router.replace('/')}
            accessibilityRole="button">
            <Text style={styles.btnText}>Browse juices</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const total = sub + store.fee;
  const short = sub < store.min;
  const outOfArea = !deliversTo(store.id, location);
  const blocked = short || outOfArea;

  const footer = (
    <View>
      <View style={[styles.card, { padding: 14, marginTop: 14 }]}>
        <SumRow label="Subtotal" value={rs(sub)} />
        <SumRow label="Delivery fee" value={rs(store.fee)} />
        <View style={[styles.rowBetween, { marginTop: 10 }]}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.totalText}>{rs(total)}</Text>
        </View>
        <Text style={[styles.disc, { marginTop: 6 }]}>Cash on delivery. No other fees.</Text>
      </View>
      {outOfArea && (
        <Pressable
          style={[styles.card, styles.notice]}
          onPress={() => setLocationSheetOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={`${store.name} does not deliver to ${LOCATIONS[location].name}. Change location`}>
          <Text style={styles.noticeText}>
            {store.name} does not deliver to {LOCATIONS[location].name}. Change your location to check out.
          </Text>
        </Pressable>
      )}
      {short && (
        <View style={[styles.card, styles.notice]}>
          <Text style={styles.noticeText}>
            Add {rs(store.min - sub)} more to reach this store&apos;s minimum order of {rs(store.min)}.
          </Text>
        </View>
      )}
      <Pressable
        style={[styles.btn, styles.btnSec, { marginTop: 12 }]}
        onPress={() => router.push({ pathname: '/store/[id]', params: { id: store.id } })}
        accessibilityRole="button">
        <Text style={[styles.btnText, { color: C.primary }]}>Add more from this store</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      {topBar}
      <FlatList
        data={cart}
        keyExtractor={(it, i) => `${i}-${it.line}`}
        renderItem={({ item, index }) => (
          <CartLine
            item={item}
            onLess={() => changeQty(index, -1)}
            onMore={() => changeQty(index, 1)}
            onRemove={() => removeLine(index)}
            onEdit={item.kind === 'menu' ? () => startEdit(index, item) : undefined}
          />
        )}
        ListHeaderComponent={
          <Text style={[styles.muted, { marginVertical: 10 }]}>
            From <Text style={{ fontFamily: F.bodyBold, color: C.ink }}>{store.name}</Text>
          </Text>
        }
        ListFooterComponent={footer}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        contentContainerStyle={{ paddingHorizontal: PAD, paddingBottom: 24 }}
      />
      <View style={[styles.bottom, { paddingBottom: insets.bottom + 12 }]}>
        <Pressable
          disabled={blocked}
          onPress={() =>
            user ? router.push('/checkout') : router.push({ pathname: '/login', params: { next: 'checkout' } })
          }
          accessibilityRole="button"
          accessibilityState={{ disabled: blocked }}
          style={({ pressed }) => [styles.btn, blocked && styles.btnOff, pressed && { opacity: 0.85 }]}>
          <Text style={[styles.btnText, blocked && { color: C.muted }]}>Checkout · {rs(total)}</Text>
        </Pressable>
      </View>

      {editing && (
        <CustomizeSheet
          juice={editing.juice}
          visible
          selection={editing.selection}
          onChange={(selection) => setEditing({ ...editing, selection })}
          onReset={() => setEditing({ ...editing, selection: defaultSelection(editing.juice) })}
          onClose={() => setEditing(null)}
          onAdd={saveEdit}
          actionLabel="Save changes"
        />
      )}
    </SafeAreaView>
  );
}

function CartLine({
  item,
  onLess,
  onMore,
  onRemove,
  onEdit,
}: {
  item: CartItem;
  onLess: () => void;
  onMore: () => void;
  onRemove: () => void;
  /** Only for menu juices; build-your-own blends are not editable here yet. */
  onEdit?: () => void;
}) {
  const juice = item.kind === 'menu' ? JUICES.find((j) => j.id === item.juiceId) : undefined;
  const name = item.kind === 'custom' ? 'Custom juice' : (juice?.name ?? 'Juice');
  // The ticket line starts with the juice name; show only the choices under the name.
  const choices =
    item.kind === 'custom'
      ? byoLine(item.byo)
      : item.line.startsWith(name)
        ? item.line.slice(name.length).trim()
        : item.line;

  return (
    <View style={[styles.card, { padding: 12 }]}>
      <View style={[styles.rowBetween, { alignItems: 'flex-start', gap: 10 }]}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.name}>{name}</Text>
          <Text style={[styles.muted, { fontSize: 12, marginTop: 2 }]}>{choices}</Text>
        </View>
        <Text style={styles.price}>{rs(item.price * item.qty)}</Text>
      </View>
      <View style={[styles.rowBetween, { marginTop: 8 }]}>
        <Pressable
          style={styles.remove}
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${name}`}>
          <Icon name="trash" size={18} color={C.primary} />
          <Text style={styles.removeText}>Remove</Text>
        </Pressable>
        {onEdit && (
          <Pressable
            style={styles.remove}
            onPress={onEdit}
            accessibilityRole="button"
            accessibilityLabel={`Edit choices for ${name}`}>
            <Text style={styles.removeText}>Edit choices</Text>
          </Pressable>
        )}
        <View style={styles.stepper}>
          <Pressable
            style={styles.stp}
            onPress={onLess}
            accessibilityRole="button"
            accessibilityLabel={item.qty === 1 ? `Remove ${name}` : `One less ${name}`}>
            <Text style={[styles.stpText, { color: C.primary }]}>−</Text>
          </Pressable>
          <Text style={styles.qty} accessibilityLabel={`Quantity ${item.qty}`}>
            {item.qty}
          </Text>
          <Pressable
            style={[styles.stp, { backgroundColor: C.primary }]}
            onPress={onMore}
            accessibilityRole="button"
            accessibilityLabel={`One more ${name}`}>
            <Text style={[styles.stpText, { color: C.onPrimary }]}>+</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

function SumRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={[styles.rowBetween, { marginTop: 6 }]}>
      <Text style={styles.body}>{label}</Text>
      <Text style={[styles.body, { fontFamily: F.bodyBold }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: PAD, paddingTop: 8 },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  h1: { fontFamily: F.head, fontSize: 20, color: C.ink },
  h2: { fontFamily: F.head, fontSize: 18, color: C.ink },
  body: { fontFamily: F.body, fontSize: 14, color: C.ink },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  disc: { fontFamily: F.body, fontSize: 11, color: C.muted },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  card: { backgroundColor: C.card, borderRadius: 18, borderWidth: 1, borderColor: C.line },
  name: { fontFamily: F.head, fontSize: 14, color: C.ink },
  price: { fontFamily: F.bodyBold, fontSize: 15, color: C.ink },
  totalText: { fontFamily: F.head, fontSize: 17, color: C.ink },
  remove: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44 },
  removeText: { fontFamily: F.bodyBold, fontSize: 13, color: C.primary },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stp: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stpText: { fontFamily: F.bodyBold, fontSize: 22, lineHeight: 26 },
  qty: { fontFamily: F.head, fontSize: 15, color: C.ink, minWidth: 20, textAlign: 'center' },
  notice: { padding: 12, marginTop: 10, backgroundColor: C.tint, borderColor: C.tint },
  noticeText: { fontFamily: F.bodyBold, fontSize: 13, color: C.ink },
  empty: { alignItems: 'center', paddingTop: 70, paddingHorizontal: PAD },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: C.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottom: {
    paddingHorizontal: PAD,
    paddingTop: 12,
    backgroundColor: C.bg,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  btn: {
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  btnSec: { backgroundColor: C.tint },
  btnOff: { backgroundColor: C.line },
  btnText: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
});
