import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Field } from '@/components/tandrust/field';
import { Icon } from '@/components/tandrust/icons';
import { C, F } from '@/theme';
import { deliversTo } from '@/data/stores';
import { LOCATIONS, STORES, rs } from '@/data/tandrust';
import { useAppState, type UnavailablePolicy } from '@/state/app-state';

const PAD = 18;

const POLICIES: { key: UnavailablePolicy; label: string; help: string }[] = [
  { key: 'substitute', label: 'Substitute', help: 'The store picks the closest match' },
  { key: 'remove', label: 'Remove the item', help: 'You are not charged for it' },
  { key: 'cancel', label: 'Cancel the order', help: 'The store calls you first' },
];

/** Pakistani mobile number: 03XX XXXXXXX (spaces and dashes allowed), or +92 3XX XXXXXXX. */
const isPkMobile = (v: string) => /^(03\d{9}|\+923\d{9})$/.test(v.replace(/[\s-]/g, ''));

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/cart'));

export default function CheckoutScreen() {
  const { cart, cartSubtotal: sub, cartStoreId, user, location, placeOrder, setLocationSheetOpen } = useAppState();
  const store = STORES.find((s) => s.id === cartStoreId);

  const [address, setAddress] = useState(`House 12, Street 4, ${LOCATIONS[location].name}`);
  const [phone, setPhone] = useState('0300 1234567');
  const [note, setNote] = useState('');
  const [policy, setPolicy] = useState<UnavailablePolicy>('substitute');
  const [tried, setTried] = useState(false);

  const topBar = (
    <View style={styles.topBar}>
      <Pressable style={styles.round} onPress={goBack} accessibilityRole="button" accessibilityLabel="Back">
        <Icon name="back" color={C.ink} />
      </Pressable>
      <Text style={styles.h1}>Checkout</Text>
    </View>
  );

  // Guards: an empty cart or a guest cannot check out.
  if (!cart.length || !store || !user) {
    const guest = !!cart.length && !user;
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        {topBar}
        <View style={styles.center}>
          <Text style={styles.h2}>{guest ? 'Log in to check out' : 'Your cart is empty'}</Text>
          <Text style={[styles.muted, { textAlign: 'center', marginTop: 6 }]}>
            {guest ? 'Your cart is saved.' : 'Add a juice before checking out.'}
          </Text>
          <Pressable
            style={[styles.btn, { marginTop: 16, alignSelf: 'stretch' }]}
            onPress={() =>
              guest ? router.replace({ pathname: '/login', params: { next: 'checkout' } }) : router.replace('/')
            }
            accessibilityRole="button">
            <Text style={styles.btnText}>{guest ? 'Log in or create account' : 'Browse juices'}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const total = sub + store.fee;
  const outOfArea = !deliversTo(store.id, location);
  const errors = {
    address: address.trim().length >= 10 ? undefined : 'Enter your full address (house, street, area).',
    phone: isPkMobile(phone) ? undefined : 'Enter a mobile number like 0300 1234567.',
  };

  const place = () => {
    setTried(true);
    if (errors.address || errors.phone || outOfArea) return;
    const order = placeOrder({ address: address.trim(), phone: phone.trim(), note: note.trim(), unavailablePolicy: policy }, store.fee);
    if (!order) return;
    // Home stays underneath, so Back from tracking goes home, not to checkout.
    if (router.canDismiss()) router.dismissAll();
    router.push({ pathname: '/order/[id]', params: { id: order.id } });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      {topBar}
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.h3}>Delivery pin</Text>
          <View style={styles.map} accessible accessibilityLabel="Map placeholder with your delivery pin">
            <Icon name="pin" size={40} color={C.primary} />
          </View>
          <Text style={[styles.muted, { fontSize: 12, marginTop: 6 }]}>
            Move the map so the pin sits on your gate. The store uses this pin. (Map is a placeholder for now.)
          </Text>

          <Text style={styles.h3}>Delivery address</Text>
          <Field
            label="Address"
            value={address}
            onChangeText={setAddress}
            multiline
            autoComplete="street-address"
            textContentType="fullStreetAddress"
            error={tried ? errors.address : undefined}
          />
          <Field
            label="Phone"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            autoComplete="tel"
            textContentType="telephoneNumber"
            error={tried ? errors.phone : undefined}
          />

          <Text style={styles.h3}>Payment</Text>
          <View style={[styles.card, styles.row, { padding: 14, borderColor: C.primary }]}>
            <View style={[styles.dot, styles.dotOn]} />
            <Text style={[styles.body, { fontFamily: F.bodyBold }]}>Cash on delivery</Text>
            <Text style={[styles.muted, { marginLeft: 'auto', fontSize: 12 }]}>Only option for now</Text>
          </View>

          <Text style={styles.h3}>If something is unavailable</Text>
          <View style={{ gap: 8 }} accessibilityRole="radiogroup">
            {POLICIES.map((p) => {
              const on = policy === p.key;
              return (
                <Pressable
                  key={p.key}
                  onPress={() => setPolicy(p.key)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: on }}
                  accessibilityLabel={`${p.label}. ${p.help}`}
                  style={[styles.card, styles.row, { padding: 12, minHeight: 52 }, on && { borderColor: C.primary }]}>
                  <View style={[styles.dot, on && styles.dotOn]} />
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.body, { fontFamily: F.bodyBold }]}>{p.label}</Text>
                    <Text style={[styles.muted, { fontSize: 12 }]}>{p.help}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>

          <View style={{ marginTop: 14 }}>
            <Field
              label="Note for the store (optional)"
              value={note}
              onChangeText={setNote}
              placeholder="e.g. Please ring the bell"
            />
          </View>

          <View style={[styles.card, { padding: 14 }]}>
            <SumRow label={`Subtotal (${cart.reduce((n, i) => n + i.qty, 0)} items)`} value={rs(sub)} />
            <SumRow label="Delivery fee" value={rs(store.fee)} />
            <View style={[styles.rowBetween, { marginTop: 10 }]}>
              <Text style={styles.totalText}>Pay on delivery</Text>
              <Text style={styles.totalText}>{rs(total)}</Text>
            </View>
          </View>
          <Text style={[styles.disc, { marginTop: 8 }]}>
            Ordering from {store.name} as {user.name}. Prices are checked again by the store before it accepts.
          </Text>
        </ScrollView>

        <View style={styles.bottom}>
          {outOfArea && (
            <Pressable
              style={styles.notice}
              onPress={() => setLocationSheetOpen(true)}
              accessibilityRole="button"
              accessibilityLabel={`${store.name} does not deliver to ${LOCATIONS[location].name}. Change location`}>
              <Text style={styles.noticeText}>
                {store.name} does not deliver to {LOCATIONS[location].name}. Change your location to place this order.
              </Text>
            </Pressable>
          )}
          <Pressable
            disabled={outOfArea}
            style={({ pressed }) => [styles.btn, outOfArea && styles.btnOff, pressed && { opacity: 0.85 }]}
            onPress={place}
            accessibilityRole="button"
            accessibilityState={{ disabled: outOfArea }}
            accessibilityLabel={`Place order, pay ${rs(total)} on delivery`}>
            <Text style={[styles.btnText, outOfArea && { color: C.muted }]}>Place order · {rs(total)}</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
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
  h2: { fontFamily: F.head, fontSize: 18, color: C.ink, textAlign: 'center' },
  h3: { fontFamily: F.head, fontSize: 14, color: C.ink, marginTop: 16, marginBottom: 8 },
  body: { fontFamily: F.body, fontSize: 14, color: C.ink },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  disc: { fontFamily: F.body, fontSize: 11, color: C.muted },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  center: { alignItems: 'center', paddingTop: 70, paddingHorizontal: PAD },
  content: { paddingHorizontal: PAD, paddingBottom: 24 },
  card: { backgroundColor: C.card, borderRadius: 16, borderWidth: 1.5, borderColor: C.line },
  map: {
    height: 130,
    borderRadius: 18,
    backgroundColor: C.tint,
    borderWidth: 1,
    borderColor: C.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: C.line, backgroundColor: C.card },
  dotOn: { backgroundColor: C.accent, borderColor: C.accent },
  totalText: { fontFamily: F.head, fontSize: 17, color: C.ink },
  bottom: {
    paddingHorizontal: PAD,
    paddingVertical: 12,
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
  btnText: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
  btnOff: { backgroundColor: C.line },
  notice: { padding: 12, marginBottom: 10, borderRadius: 14, backgroundColor: C.tint },
  noticeText: { fontFamily: F.bodyBold, fontSize: 13, color: C.ink },
});
