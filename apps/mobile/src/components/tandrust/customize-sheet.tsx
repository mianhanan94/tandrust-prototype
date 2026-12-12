import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { C, F } from '@/theme';
import {
  EXTRAS,
  SIZES,
  SUGAR_LEVELS,
  PRICE_PER_UNIT,
  calc,
  changeSize,
  defaultSelection,
  defaultUnits,
  formatTsp,
  sugarTsp,
  ticketLine,
  unitBounds,
  type ExtraId,
  type Selection,
} from '@/data/customize';
import { DISCLAIMER, SUGAR_NOTE, rs, type Juice } from '@/data/tandrust';

import { Icon } from './icons';

type Props = {
  juice: Juice;
  visible: boolean;
  selection: Selection;
  onChange: (sel: Selection) => void;
  /** Back to the juice's default recipe (brief 009). */
  onReset: () => void;
  onClose: () => void;
  onAdd: () => void;
  /** Main button text; "Add to cart" on the juice screen, "Save changes" when editing a cart line. */
  actionLabel?: string;
};

// Bottom sheet opened from the juice detail screen (prototype custSheet).
export function CustomizeSheet({
  juice: j,
  visible,
  selection: sel,
  onChange,
  onReset,
  onClose,
  onAdd,
  actionLabel = 'Add to cart',
}: Props) {
  const insets = useSafeAreaInsets();
  const n = calc(j, sel);
  const { min, max } = unitBounds(j, sel.size);
  const included = defaultUnits(j, sel.size);
  const set = (patch: Partial<Selection>) => onChange({ ...sel, ...patch });
  const d = defaultSelection(j);
  const changed =
    sel.sugar !== d.sugar || sel.size !== d.size || sel.units !== d.units || sel.extras.length > 0;
  const sweetAddOn = sel.extras.some((id) => EXTRAS.find((e) => e.id === id)!.addedSugar > 0);
  const toggleExtra = (id: ExtraId) =>
    set({ extras: sel.extras.includes(id) ? sel.extras.filter((x) => x !== id) : [...sel.extras, id] });

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose} accessibilityLabel="Close">
        <Pressable style={styles.sheet} onPress={() => {}}>
          <View style={styles.grab} />
          <View style={styles.rowBetween}>
            <Text style={styles.title}>{j.name}</Text>
            <View style={styles.row}>
              {changed && (
                <Pressable
                  style={styles.reset}
                  onPress={onReset}
                  accessibilityRole="button"
                  accessibilityLabel="Reset to default">
                  <Text style={styles.resetText}>Reset</Text>
                </Pressable>
              )}
              <Pressable
                style={[styles.round, { backgroundColor: C.tint }]}
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Close">
                <Icon name="close" color={C.ink} />
              </Pressable>
            </View>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 8 }}>
            <Text style={styles.h3}>Added sugar</Text>
            <View style={styles.optRow}>
              {SUGAR_LEVELS.map((g, i) => {
                // Teaspoons for the chosen size, the same number the store sees on the ticket.
                const tsp = formatTsp(sugarTsp(i, sel.size));
                return (
                  <Opt
                    key={g.name}
                    label={g.name}
                    sub={tsp}
                    on={sel.sugar === i}
                    onPress={() => set({ sugar: i })}
                    a11y={`${g.name}, ${tsp} of table sugar`}
                  />
                );
              })}
            </View>

            <Text style={[styles.disc, { marginTop: 6 }]}>
              {sel.sugar === 0 && sweetAddOn
                ? 'No table sugar. Honey is still added sugar, so the drink is not sugar free.'
                : 'No sugar means no added sugar. Fruit and milk still have natural sugar.'}
            </Text>

            <Text style={styles.h3}>{j.unit}</Text>
            <View style={[styles.card, styles.rowBetween, { paddingVertical: 8, paddingHorizontal: 12 }]}>
              <Text style={styles.body}>
                {sel.units} {j.unit.toLowerCase()}
                {sel.units === included && <Text style={styles.muted}> (included in {SIZES[sel.size].name})</Text>}
              </Text>
              <View style={styles.stepper}>
                <Pressable
                  style={[styles.stp, sel.units <= min && { opacity: 0.4 }]}
                  disabled={sel.units <= min}
                  onPress={() => set({ units: sel.units - 1 })}
                  accessibilityRole="button"
                  accessibilityLabel={`Less ${j.unit.toLowerCase()}`}>
                  <Text style={[styles.stpText, { color: C.primary }]}>−</Text>
                </Pressable>
                <Text style={styles.count} accessibilityLiveRegion="polite">
                  {sel.units}
                </Text>
                <Pressable
                  style={[styles.stp, { backgroundColor: C.primary }, sel.units >= max && { opacity: 0.4 }]}
                  disabled={sel.units >= max}
                  onPress={() => set({ units: sel.units + 1 })}
                  accessibilityRole="button"
                  accessibilityLabel={`More ${j.unit.toLowerCase()}`}>
                  <Text style={[styles.stpText, { color: C.onPrimary }]}>+</Text>
                </Pressable>
              </View>
            </View>
            <Text style={[styles.disc, { marginTop: 6 }]}>
              Up to {max}. Each extra adds {rs(PRICE_PER_UNIT)}.
            </Text>

            <Text style={styles.h3}>Size</Text>
            <View style={styles.optRow}>
              {SIZES.map((z, i) => {
                const price = z.priceDelta ? `${z.priceDelta > 0 ? '+' : '−'}${rs(Math.abs(z.priceDelta))}` : 'Base';
                const sub = `${z.ml} ml · ${price}`;
                return (
                  <Opt
                    key={z.name}
                    label={z.name}
                    sub={sub}
                    on={sel.size === i}
                    onPress={() => onChange(changeSize(j, sel, i))}
                    a11y={`${z.name}, ${sub}`}
                  />
                );
              })}
            </View>

            <Text style={styles.h3}>Add-ons</Text>
            <View style={{ gap: 8 }}>
              {EXTRAS.map((e) => {
                const on = sel.extras.includes(e.id);
                return (
                  <Pressable
                    key={e.id}
                    onPress={() => toggleExtra(e.id)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: on }}
                    accessibilityLabel={`${e.name}, plus ${rs(e.priceDelta)}`}
                    style={[styles.card, styles.rowBetween, styles.extra, on && { borderColor: C.primary }]}>
                    <View style={styles.row}>
                      <View style={[styles.dot, on && styles.dotOn]} />
                      <Text style={styles.body}>{e.name}</Text>
                    </View>
                    <Text style={styles.muted}>+{rs(e.priceDelta)}</Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={[styles.card, { padding: 12, marginTop: 14 }]}>
              <Text style={styles.body}>
                <Text style={{ fontFamily: F.bodyBold }}>Your order: </Text>
                {ticketLine(j, sel)}
              </Text>
            </View>
            <Text style={[styles.disc, { marginTop: 8 }]}>
              {SUGAR_NOTE} {DISCLAIMER}
            </Text>
          </ScrollView>

          <View style={{ paddingTop: 10, paddingBottom: insets.bottom + 12 }}>
            {/* Live nutrition stays in view while choices change (brief 009, review finding 2026-12-13). */}
            <View
              style={styles.strip}
              accessible
              accessibilityLiveRegion="polite"
              accessibilityLabel={`About ${n.kcal} kcal, ${n.totalSugar} grams total sugar of which ${n.addedSugar} grams added, ${n.protein} grams protein`}>
              <Stat value={`~${n.kcal}`} label="kcal" />
              <Stat value={`~${n.totalSugar} g`} label="total sugar" />
              <Stat value={`~${n.addedSugar} g`} label="added sugar" />
              <Stat value={`~${n.protein} g`} label="protein" />
            </View>
            <Pressable
              onPress={onAdd}
              accessibilityRole="button"
              accessibilityLabel={`${actionLabel}, ${rs(n.price)}`}
              style={({ pressed }) => [styles.btn, pressed && { opacity: 0.85 }]}>
              <Text style={styles.btnText}>{actionLabel}</Text>
              <Text style={styles.btnText}>{rs(n.price)}</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function Opt({
  label,
  sub,
  on,
  onPress,
  a11y,
}: {
  label: string;
  sub: string;
  on: boolean;
  onPress: () => void;
  a11y: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected: on }}
      accessibilityLabel={a11y}
      style={[styles.opt, on && styles.optOn]}>
      <Text style={[styles.optText, on && { color: C.onPrimary }]}>{label}</Text>
      <Text style={[styles.optSub, on && { color: C.onPrimary }]}>{sub}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: C.scrim, justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: C.bg,
    maxHeight: '88%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 8,
  },
  grab: { width: 44, height: 5, borderRadius: 3, backgroundColor: C.line, alignSelf: 'center', marginTop: 4, marginBottom: 12 },
  title: { fontFamily: F.head, fontSize: 18, color: C.ink, flexShrink: 1 },
  h3: { fontFamily: F.head, fontSize: 14, color: C.ink, marginTop: 16, marginBottom: 8 },
  body: { fontFamily: F.body, fontSize: 14, color: C.ink },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  disc: { fontFamily: F.body, fontSize: 11, lineHeight: 15, color: C.muted },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  round: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: C.card, borderRadius: 16, borderWidth: 1.5, borderColor: C.line },
  optRow: { flexDirection: 'row', gap: 8 },
  opt: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: C.card,
    borderWidth: 1.5,
    borderColor: C.line,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  optOn: { backgroundColor: C.primary, borderColor: C.primary },
  optText: { fontFamily: F.bodyBold, fontSize: 13, color: C.ink, textAlign: 'center' },
  optSub: { fontFamily: F.body, fontSize: 11, color: C.muted },
  reset: { minHeight: 44, paddingHorizontal: 12, justifyContent: 'center' },
  resetText: { fontFamily: F.bodyBold, fontSize: 13, color: C.primary },
  strip: { flexDirection: 'row', gap: 6, marginBottom: 10 },
  stat: {
    flex: 1,
    paddingVertical: 6,
    alignItems: 'center',
    backgroundColor: C.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.line,
  },
  statValue: { fontFamily: F.head, fontSize: 14, color: C.ink },
  statLabel: { fontFamily: F.body, fontSize: 10, color: C.muted },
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
  count: { fontFamily: F.head, fontSize: 16, color: C.ink, minWidth: 20, textAlign: 'center' },
  extra: { paddingVertical: 10, paddingHorizontal: 14, minHeight: 48 },
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: C.line, backgroundColor: C.card },
  dotOn: { backgroundColor: C.accent, borderColor: C.accent },
  btn: {
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: C.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  btnText: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
});
