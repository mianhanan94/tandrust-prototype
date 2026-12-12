import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { Glass, Icon } from '@/components/tandrust/icons';
import { EmptyState } from '@/components/tandrust/query-states';
import { C, F } from '@/constants/tandrust';
import { DELIVERED, STAGES } from '@/data/orders';
import { STORES, rs } from '@/data/tandrust';
import { useAppState, type UnavailablePolicy } from '@/state/app-state';

const PAD = 18;
const STAR = 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z';
const STAR_ON = '#F5A400';
const STAR_OFF = '#C9A9B0';

const POLICY_TEXT: Record<UnavailablePolicy, string> = {
  substitute: 'Substitute with the closest match',
  remove: 'Remove the item',
  cancel: 'Cancel the order',
};

// Back from tracking always lands on Home (as in the prototype), not on checkout.
const goHome = () => {
  if (router.canDismiss()) router.dismissAll();
  else router.replace('/');
};

export default function TrackScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { orders, advanceOrder, cancelOrder, rateOrder, showToast } = useAppState();
  const o = orders.find((x) => x.id === id);
  const store = o && STORES.find((s) => s.id === o.storeId);

  const topBar = (
    <View style={styles.topBar}>
      <Pressable style={styles.round} onPress={goHome} accessibilityRole="button" accessibilityLabel="Home">
        <Icon name="home" color={C.ink} />
      </Pressable>
      <Text style={styles.h1}>{o ? `Order ${o.id}` : 'Order'}</Text>
    </View>
  );

  if (!o || !store) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        {topBar}
        <EmptyState
          title="Order not found"
          message="We could not find this order."
          action="Go home"
          onAction={goHome}
        />
      </SafeAreaView>
    );
  }

  const i = o.stage;
  const delivered = i === DELIVERED;
  const title = o.cancelled ? 'Order cancelled' : STAGES[i];
  const sub = o.cancelled ? 'You were not charged.' : delivered ? 'Enjoy your juice!' : `Estimated ${store.time}`;

  const confirmCancel = () =>
    Alert.alert('Cancel this order?', `${store.name} has not accepted it yet.`, [
      { text: 'Keep order', style: 'cancel' },
      {
        text: 'Cancel order',
        style: 'destructive',
        onPress: () => {
          cancelOrder(o.id);
          showToast('Order cancelled');
        },
      },
    ]);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      {topBar}
      <ScrollView contentContainerStyle={{ paddingHorizontal: PAD, paddingBottom: 24 }}>
        {/* Status card */}
        <View style={[styles.card, { padding: 18, marginTop: 14, alignItems: 'center' }]} accessibilityLiveRegion="polite">
          <Glass color={o.cancelled ? C.muted : C.primary} size={100} />
          <Text style={[styles.h2, { marginTop: 6 }]}>{title}</Text>
          <Text style={styles.muted}>{sub}</Text>
          {!o.cancelled && (
            <View
              style={styles.bar}
              accessibilityRole="progressbar"
              accessibilityValue={{ min: 0, max: DELIVERED, now: i }}>
              <View style={[styles.barFill, { width: `${(i / DELIVERED) * 100}%` }]} />
            </View>
          )}
        </View>

        {/* Timeline */}
        {!o.cancelled && (
          <View style={[styles.card, { padding: 14, marginTop: 12, gap: 12 }]}>
            {STAGES.map((t, k) => (
              <View key={t} style={[styles.row, { opacity: k <= i ? 1 : 0.45 }]}>
                <View style={[styles.dot, k <= i && styles.dotOn]} />
                <Text style={styles.stageText}>{t}</Text>
                {k === i && !delivered && <Text style={[styles.muted, { marginLeft: 'auto', fontSize: 12 }]}>Now</Text>}
              </View>
            ))}
          </View>
        )}

        {/* What was ordered */}
        <View style={[styles.card, { padding: 14, marginTop: 12 }]}>
          <Text style={[styles.muted, { fontSize: 12 }]}>Sent to {store.name}</Text>
          {o.lines.map((l, k) => (
            <Text key={k} style={styles.line}>
              {l}
            </Text>
          ))}
          <Text style={[styles.muted, { fontSize: 12, marginTop: 8 }]}>
            If something is unavailable: {POLICY_TEXT[o.unavailablePolicy]}
          </Text>
          {o.note ? <Text style={[styles.muted, { fontSize: 12, marginTop: 2 }]}>Note: {o.note}</Text> : null}
          <View style={[styles.rowBetween, { marginTop: 8 }]}>
            <Text style={styles.muted}>{o.cancelled ? 'Total' : 'Pay on delivery'}</Text>
            <Text style={styles.total}>{rs(o.total)}</Text>
          </View>
        </View>

        {!o.cancelled && i === 0 && (
          <Pressable style={[styles.btn, styles.btnSec, { marginTop: 12 }]} onPress={confirmCancel} accessibilityRole="button">
            <Text style={[styles.btnText, { color: C.primary }]}>Cancel order</Text>
          </Pressable>
        )}

        {!o.cancelled && !delivered && (
          <Pressable
            style={[styles.btn, { marginTop: 10, backgroundColor: C.accent }]}
            onPress={() => advanceOrder(o.id)}
            accessibilityRole="button">
            <Text style={styles.btnText}>Demo: move to next stage</Text>
          </Pressable>
        )}

        {delivered && (
          <View style={[styles.card, { padding: 14, marginTop: 12, alignItems: 'center' }]}>
            <Text style={[styles.stageText, { fontSize: 15 }]}>
              {o.rating ? 'Thanks for rating!' : 'Rate your order'}
            </Text>
            <View style={[styles.row, { marginTop: 6, gap: 0 }]} accessibilityRole="radiogroup">
              {[1, 2, 3, 4, 5].map((n) => {
                const on = !!o.rating && n <= o.rating;
                return (
                  <Pressable
                    key={n}
                    onPress={() => rateOrder(o.id, n)}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: o.rating === n }}
                    accessibilityLabel={`${n} star${n > 1 ? 's' : ''}`}
                    style={styles.starBtn}>
                    <Svg width={30} height={30} viewBox="0 0 24 24">
                      <Path
                        d={STAR}
                        fill={on ? STAR_ON : 'none'}
                        stroke={on ? STAR_ON : STAR_OFF}
                        strokeWidth={1.5}
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}

        <Text style={[styles.disc, { marginTop: 12 }]}>
          Sample order. In the real app the store updates the status and this screen changes live.
        </Text>
      </ScrollView>
    </SafeAreaView>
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
  h2: { fontFamily: F.head, fontSize: 18, color: C.ink, textAlign: 'center' },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  disc: { fontFamily: F.body, fontSize: 11, color: C.muted, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  card: { backgroundColor: C.card, borderRadius: 18, borderWidth: 1, borderColor: C.line },
  bar: { alignSelf: 'stretch', height: 10, borderRadius: 5, backgroundColor: C.line, marginTop: 14, overflow: 'hidden' },
  barFill: { height: 10, borderRadius: 5, backgroundColor: C.accent },
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: C.line, backgroundColor: C.card },
  dotOn: { backgroundColor: C.accent, borderColor: C.accent },
  stageText: { fontFamily: F.bodyBold, fontSize: 14, color: C.ink },
  line: { fontFamily: F.bodyBold, fontSize: 14, color: C.ink, marginTop: 4 },
  total: { fontFamily: F.head, fontSize: 16, color: C.ink },
  starBtn: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  btn: {
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  btnSec: { backgroundColor: C.tint },
  btnText: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
});
