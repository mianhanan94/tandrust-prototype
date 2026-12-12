import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/tandrust/icons';
import { C, F } from '@/constants/tandrust';
import {
  BYO_BASES,
  BYO_BOOSTS,
  BYO_FRUITS,
  BYO_STORE,
  MAX_FRUITS,
  byoErrors,
  byoLine,
  byoTicketLine,
  byoTotals,
  defaultByo,
  type ByoSelection,
} from '@/data/byo';
import { getNearbyStores } from '@/data/stores';
import { DISCLAIMER, STORES, rs } from '@/data/tandrust';
import { useAppState, type CartItem } from '@/state/app-state';

const PAD = 18;
const STEPS = ['Base', 'Fruits', 'Boost'] as const;

export default function BuildScreen() {
  const { location, addToCart, replaceCart, cartStoreId } = useAppState();
  const [step, setStep] = useState(0);
  const [b, setB] = useState<ByoSelection>(defaultByo);

  const store = STORES.find((s) => s.id === BYO_STORE)!;
  const delivers = getNearbyStores(location).some((s) => s.id === BYO_STORE);
  const closed = store.status === 'closed';
  const { price, kcal } = byoTotals(b);
  const errors = byoErrors(b);
  const blocked = !delivers || closed || (step === 1 && b.fruits.length === 0);

  const back = () => {
    if (step > 0) setStep(step - 1);
    else if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  const toggleFruit = (i: number) => {
    const has = b.fruits.includes(i);
    if (!has && b.fruits.length >= MAX_FRUITS) return;
    setB({ ...b, fruits: has ? b.fruits.filter((x) => x !== i) : [...b.fruits, i] });
  };

  const add = () => {
    if (errors.length) return Alert.alert('Almost there', errors.join('\n'));
    const item: CartItem = { kind: 'custom', storeId: BYO_STORE, qty: 1, price, line: byoTicketLine(b), byo: b };
    const done = () => router.replace('/cart');
    if (addToCart(item)) return done();
    const other = STORES.find((s) => s.id === cartStoreId)?.name ?? 'another store';
    Alert.alert('Start a new cart?', `Your cart has items from ${other}. One order can only have one store.`, [
      { text: 'Keep my cart', style: 'cancel' },
      {
        text: 'Clear cart and add this',
        style: 'destructive',
        onPress: () => {
          replaceCart(item);
          done();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <Pressable
          style={styles.round}
          onPress={back}
          accessibilityRole="button"
          accessibilityLabel={step > 0 ? `Back to ${STEPS[step - 1]}` : 'Back'}>
          <Icon name="back" color={C.ink} />
        </Pressable>
        <Text style={styles.h1}>Build your own</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: PAD, paddingBottom: 16 }}>
        {/* Progress */}
        <View
          style={[styles.row, { gap: 6, marginTop: 14 }]}
          accessibilityRole="progressbar"
          accessibilityLabel={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`}>
          {STEPS.map((t, i) => (
            <View key={t} style={{ flex: 1 }}>
              <View style={[styles.progress, i <= step && { backgroundColor: C.primary }]} />
              <Text style={[styles.muted, { fontSize: 11, marginTop: 4 }]}>
                {i + 1}. {t}
              </Text>
            </View>
          ))}
        </View>

        <Text style={[styles.muted, { marginTop: 10 }]}>
          From <Text style={{ fontFamily: F.bodyBold, color: C.ink }}>{store.name}</Text>
        </Text>
        {!delivers && (
          <Notice text={`${store.name} does not deliver to your location. Change your location to build a juice.`} />
        )}
        {delivers && closed && <Notice text="This store is closed now. Opens at 11 am." />}

        {step === 0 && (
          <>
            <Text style={styles.h2}>Pick a base</Text>
            {BYO_BASES.map((x, i) => (
              <Choice
                key={x.name}
                label={x.name}
                right={rs(x.price)}
                on={b.base === i}
                role="radio"
                onPress={() => setB({ ...b, base: i })}
              />
            ))}
          </>
        )}

        {step === 1 && (
          <>
            <Text style={[styles.h2, { marginBottom: 4 }]}>Pick up to {MAX_FRUITS} fruits</Text>
            <Text style={[styles.muted, { marginBottom: 8 }]} accessibilityLiveRegion="polite">
              {b.fruits.length} of {MAX_FRUITS} chosen
            </Text>
            {BYO_FRUITS.map((x, i) => {
              const on = b.fruits.includes(i);
              const full = !on && b.fruits.length >= MAX_FRUITS;
              return (
                <Choice
                  key={x.name}
                  label={x.name}
                  right={`+${rs(x.price)}`}
                  on={on}
                  disabled={full}
                  role="checkbox"
                  onPress={() => toggleFruit(i)}
                />
              );
            })}
          </>
        )}

        {step === 2 && (
          <>
            <Text style={styles.h2}>Add a booster</Text>
            {BYO_BOOSTS.map((x, i) => (
              <Choice
                key={x.name}
                label={x.name}
                right={x.price ? `+${rs(x.price)}` : 'Free'}
                on={b.boost === i}
                role="radio"
                onPress={() => setB({ ...b, boost: i })}
              />
            ))}
            <View style={[styles.card, { padding: 12, marginTop: 6 }]}>
              <Text style={styles.body}>
                <Text style={{ fontFamily: F.bodyBold }}>Your juice: </Text>
                {byoLine(b)}
              </Text>
              <Text style={styles.muted}>~{kcal} kcal</Text>
            </View>
            <Text style={[styles.disc, { marginTop: 8 }]}>{DISCLAIMER}</Text>
          </>
        )}
      </ScrollView>

      <View style={styles.bottom}>
        <View style={[styles.rowBetween, { marginBottom: 8 }]}>
          <Text style={styles.muted}>~{kcal} kcal</Text>
          <Text style={styles.total}>{rs(price)}</Text>
        </View>
        <Pressable
          disabled={blocked}
          onPress={step < 2 ? () => setStep(step + 1) : add}
          accessibilityRole="button"
          accessibilityState={{ disabled: blocked }}
          style={({ pressed }) => [styles.btn, blocked && styles.btnOff, pressed && { opacity: 0.85 }]}>
          <Text style={[styles.btnText, blocked && { color: C.muted }]}>
            {step === 1 && b.fruits.length === 0
              ? 'Pick at least 1 fruit'
              : step < 2
                ? 'Next'
                : `Add to cart · ${rs(price)}`}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function Notice({ text }: { text: string }) {
  return (
    <View style={[styles.card, { padding: 12, marginTop: 10, backgroundColor: C.tint, borderColor: C.tint }]}>
      <Text style={[styles.body, { fontFamily: F.bodyBold, fontSize: 13 }]}>{text}</Text>
    </View>
  );
}

function Choice({
  label,
  right,
  on,
  disabled,
  role,
  onPress,
}: {
  label: string;
  right: string;
  on: boolean;
  disabled?: boolean;
  role: 'radio' | 'checkbox';
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={role}
      accessibilityState={{ checked: on, disabled }}
      accessibilityLabel={`${label}, ${right}`}
      style={[styles.card, styles.choice, on && { borderColor: C.primary }, disabled && { opacity: 0.45 }]}>
      <View style={[styles.row, { gap: 10 }]}>
        <View style={[styles.dot, on && styles.dotOn]} />
        <Text style={[styles.body, { fontFamily: F.bodyBold }]}>{label}</Text>
      </View>
      <Text style={styles.muted}>{right}</Text>
    </Pressable>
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
  h2: { fontFamily: F.head, fontSize: 17, color: C.ink, marginTop: 14, marginBottom: 8 },
  body: { fontFamily: F.body, fontSize: 14, color: C.ink },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  disc: { fontFamily: F.body, fontSize: 11, color: C.muted },
  total: { fontFamily: F.head, fontSize: 17, color: C.ink },
  row: { flexDirection: 'row', alignItems: 'center' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  progress: { height: 6, borderRadius: 3, backgroundColor: C.line },
  card: { backgroundColor: C.card, borderRadius: 16, borderWidth: 1.5, borderColor: C.line },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    minHeight: 52,
    marginBottom: 8,
  },
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: C.line, backgroundColor: C.card },
  dotOn: { backgroundColor: C.accent, borderColor: C.accent },
  bottom: {
    paddingHorizontal: PAD,
    paddingTop: 10,
    paddingBottom: 12,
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
  btnOff: { backgroundColor: C.line },
  btnText: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
});
