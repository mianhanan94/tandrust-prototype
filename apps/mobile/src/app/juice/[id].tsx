import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Glass, Icon } from '@/components/tandrust/icons';
import { CustomizeSheet } from '@/components/tandrust/customize-sheet';
import { CartButton } from '@/components/tandrust/location-header';
import { EmptyState, ErrorState, SkeletonRows } from '@/components/tandrust/query-states';
import { Tag } from '@/components/tandrust/store-tags';
import { C, F } from '@/theme';
import { useJuice } from '@/data/juices';
import { SIZES, calc, defaultSelection, ticketLine, type Selection, type Totals } from '@/data/customize';
import { DISCLAIMER, STORES, SUGAR_NOTE, rs, type Juice } from '@/data/tandrust';
import { useAppState, type CartItem } from '@/state/app-state';

const PAD = 18;
type TabKey = 'nutrition' | 'ingredients' | 'allergens';
const TABS: { key: TabKey; label: string }[] = [
  { key: 'nutrition', label: 'Nutrition' },
  { key: 'ingredients', label: 'Ingredients' },
  { key: 'allergens', label: 'Allergens' },
];

const storeName = (id: string | null) => STORES.find((x) => x.id === id)?.name ?? 'another store';

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

function BackButton() {
  return (
    <Pressable style={styles.round} onPress={goBack} accessibilityRole="button" accessibilityLabel="Back">
      <Icon name="back" color={C.ink} />
    </Pressable>
  );
}

export default function JuiceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const q = useJuice(id ?? '');
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<TabKey>('nutrition');
  const [sel, setSel] = useState<Selection | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const { addToCart, replaceCart, cartStoreId, showToast } = useAppState();

  if (q.status !== 'success' || q.data === null) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        <View style={styles.topBar}>
          <BackButton />
          <CartButton />
        </View>
        <View style={{ paddingHorizontal: PAD, paddingTop: 12 }}>
          {q.status === 'loading' ? (
            <SkeletonRows count={3} height={120} />
          ) : q.status === 'error' ? (
            <ErrorState message={q.message} onRetry={q.retry} />
          ) : (
            <EmptyState
              title="Juice not found"
              message="This juice may have been removed from the menu."
              action="Go home"
              onAction={() => router.replace('/')}
            />
          )}
        </View>
      </SafeAreaView>
    );
  }

  const { juice: j, store: s } = q.data;
  const selection = sel ?? defaultSelection(j);
  const n = calc(j, selection);
  const closed = s.status === 'closed';

  const openSheet = () => {
    setSel(selection);
    setSheetOpen(true);
  };
  const added = () => {
    setSheetOpen(false);
    showToast('Added to cart');
  };
  const onAdd = () => {
    const item: CartItem = {
      kind: 'menu',
      juiceId: j.id,
      storeId: s.id,
      qty: 1,
      price: n.price,
      line: ticketLine(j, selection),
      selection,
    };
    if (addToCart(item)) return added();
    const other = storeName(cartStoreId);
    Alert.alert('Start a new cart?', `Your cart has items from ${other}. One order can only have one store.`, [
      { text: 'Keep my cart', style: 'cancel' },
      {
        text: 'Clear cart and add this',
        style: 'destructive',
        onPress: () => {
          replaceCart(item);
          added();
        },
      },
    ]);
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={[styles.hero, { backgroundColor: j.color + '40', paddingTop: insets.top }]}>
          <Glass color={j.color} size={190} />
          <View style={[styles.topBar, styles.overlayBar, { top: insets.top + 8 }]}>
            <BackButton />
            <CartButton />
          </View>
        </View>

        <View style={{ paddingHorizontal: PAD, paddingTop: 16 }}>
          <Text style={styles.h1}>{j.name}</Text>
          <Pressable
            onPress={() => router.push({ pathname: '/store/[id]', params: { id: s.id } })}
            accessibilityRole="link"
            accessibilityLabel={`From ${s.name}. Open store`}
            style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text style={styles.muted}>
              <Text style={{ fontFamily: F.bodyBold, color: C.primary }}>{s.name}</Text> · {j.desc}
            </Text>
          </Pressable>

          {/* Serving size and the allergens a customer must see before anything else. */}
          <View style={styles.facts}>
            <Text style={styles.factText}>
              {SIZES[selection.size].name} · {SIZES[selection.size].ml} ml
            </Text>
            {j.allergens.map((a) => (
              <Tag key={a} label={`Contains ${a.toLowerCase()}`} />
            ))}
          </View>

          {s.status === 'busy' && <Notice text="This store is busy. Orders may take longer." tint />}
          {closed && <Notice text="Closed now. Opens at 11 am." />}

          {/* Number strip: always visible above the tabs */}
          <View style={styles.strip}>
            <Stat value={`~${n.kcal}`} label="kcal" />
            <Stat value={`~${n.totalSugar} g`} label="total sugar" />
            <Stat value={`~${n.addedSugar} g`} label="added sugar" />
          </View>

          <View style={styles.tabs} accessibilityRole="tablist">
            {TABS.map((t) => {
              const on = tab === t.key;
              return (
                <Pressable
                  key={t.key}
                  onPress={() => setTab(t.key)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: on }}
                  style={[styles.chip, on && styles.chipOn]}>
                  <Text style={[styles.chipText, on && { color: C.onPrimary }]}>{t.label}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.card}>
            {tab === 'nutrition' && <NutritionTab totals={n} />}
            {tab === 'ingredients' && <IngredientsTab juice={j} />}
            {tab === 'allergens' && <AllergensTab juice={j} />}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        {!closed && (
          // The whole cost before the customer commits (review 2026-12-13).
          <Text
            style={styles.costLine}
            accessibilityLabel={`Delivery ${rs(s.fee)}. Minimum order ${rs(s.min)}${
              n.price < s.min ? `. Add ${rs(s.min - n.price)} more to order this alone` : ''
            }`}>
            Delivery {rs(s.fee)} · Minimum order {rs(s.min)}
            {n.price < s.min ? (
              <Text style={{ color: C.primary }}> · add {rs(s.min - n.price)} more to order this alone</Text>
            ) : null}
          </Text>
        )}
        <Pressable
          disabled={closed}
          onPress={openSheet}
          accessibilityRole="button"
          accessibilityState={{ disabled: closed }}
          style={({ pressed }) => [styles.btn, closed && styles.btnOff, pressed && { opacity: 0.85 }]}>
          <Text style={[styles.btnText, closed && { color: C.muted }]}>
            {closed ? 'Store is closed' : `Customize and add · ${rs(n.price)}`}
          </Text>
        </Pressable>
      </View>

      <CustomizeSheet
        juice={j}
        visible={sheetOpen}
        selection={selection}
        onChange={setSel}
        onReset={() => setSel(defaultSelection(j))}
        onClose={() => setSheetOpen(false)}
        onAdd={onAdd}
      />

    </View>
  );
}

function Notice({ text, tint }: { text: string; tint?: boolean }) {
  return (
    <View style={[styles.notice, tint && { backgroundColor: C.tint }]}>
      <Text style={styles.noticeText}>{text}</Text>
    </View>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat} accessible accessibilityLabel={`About ${value.replace('~', '')} ${label}`}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={[styles.muted, { fontSize: 11 }]}>{label}</Text>
    </View>
  );
}

function Row({ label, value, indent }: { label: string; value: string; indent?: boolean }) {
  return (
    <View style={styles.tableRow}>
      <Text style={[styles.body, indent && { paddingLeft: 14, color: C.muted }]}>{label}</Text>
      <Text style={[styles.body, { fontFamily: F.bodyBold }]}>{value}</Text>
    </View>
  );
}

function NutritionTab({ totals: n }: { totals: Totals }) {
  return (
    <View>
      <Row label="Calories" value={`~${n.kcal} kcal`} />
      <Row label="Total sugar" value={`~${n.totalSugar} g`} />
      <Row label="of which added sugar" value={`~${n.addedSugar} g`} indent />
      <Row label="Protein" value={`~${n.protein} g`} />
      <Text style={[styles.disc, { marginTop: 10 }]}>{SUGAR_NOTE}</Text>
      <Text style={styles.disc}>{DISCLAIMER}</Text>
      <Text style={styles.disc}>
        Sample numbers for this prototype. Real values will be sourced and reviewed by a nutritionist before showing.
      </Text>
    </View>
  );
}

function IngredientsTab({ juice: j }: { juice: Juice }) {
  return (
    <View style={{ gap: 8, paddingTop: 6 }}>
      {j.ingredients.map((i) => (
        <View key={i} style={styles.ingRow}>
          <Icon name="leaf" size={20} color={C.accent} />
          <Text style={styles.body}>{i}</Text>
        </View>
      ))}
    </View>
  );
}

function AllergensTab({ juice: j }: { juice: Juice }) {
  if (!j.allergens.length)
    return <Text style={[styles.muted, { paddingTop: 8 }]}>No common allergens listed.</Text>;
  return (
    <View>
      <View style={[styles.ingRow, { flexWrap: 'wrap', paddingTop: 8 }]}>
        {j.allergens.map((a) => (
          <Tag key={a} label={a} />
        ))}
      </View>
      <Text style={[styles.disc, { marginTop: 10 }]}>Always check with the store if you have an allergy.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  hero: { height: 230, alignItems: 'center', justifyContent: 'center', boxSizing: 'content-box' },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: PAD,
    paddingTop: 8,
  },
  overlayBar: { position: 'absolute', left: 0, right: 0, paddingTop: 0 },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  h1: { fontFamily: F.head, fontSize: 22, color: C.ink },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  body: { fontFamily: F.body, fontSize: 14, color: C.ink },
  disc: { fontFamily: F.body, fontSize: 11, lineHeight: 15, color: C.muted, marginTop: 4 },
  notice: {
    padding: 12,
    marginTop: 8,
    borderRadius: 14,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
  },
  noticeText: { fontFamily: F.bodyBold, fontSize: 13, color: C.ink },
  strip: { flexDirection: 'row', gap: 10, marginTop: 12 },
  stat: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
    backgroundColor: C.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.line,
  },
  statValue: { fontFamily: F.head, fontSize: 16, color: C.ink },
  tabs: { flexDirection: 'row', gap: 8, marginTop: 14, marginBottom: 6 },
  chip: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipOn: { backgroundColor: C.primary, borderColor: C.primary },
  chipText: { fontFamily: F.bodyBold, fontSize: 13, color: C.ink },
  card: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 12,
    backgroundColor: C.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.line,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  ingRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  footer: {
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
  facts: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 4 },
  factText: { fontFamily: F.bodyBold, fontSize: 13, color: C.ink },
  costLine: { fontFamily: F.bodyBold, fontSize: 12, color: C.muted, textAlign: 'center', marginBottom: 8 },
  btnOff: { backgroundColor: C.line },
  btnText: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
});
