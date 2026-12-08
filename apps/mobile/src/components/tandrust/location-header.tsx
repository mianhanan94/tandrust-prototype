import { type ReactNode } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { C, F } from '@/constants/tandrust';
import { LOCATIONS, type LocationKey } from '@/data/tandrust';
import { useAppState } from '@/state/app-state';

import { Icon } from './icons';

// "Deliver to" row + cart button shown at the top of the tab screens.
export function LocationHeader({ children }: { children?: ReactNode }) {
  const { location, cartCount, setLocationSheetOpen } = useAppState();

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Pressable
          style={styles.locBtn}
          onPress={() => setLocationSheetOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={`Deliver to ${LOCATIONS[location].name}. Change location`}>
          <Icon name="pin" color={C.primary} />
          <View style={{ flexShrink: 1 }}>
            <Text style={styles.small}>Deliver to</Text>
            <Text style={styles.locName} numberOfLines={1}>
              {LOCATIONS[location].name}
            </Text>
          </View>
        </Pressable>
        <Pressable
          style={styles.round}
          accessibilityRole="button"
          accessibilityLabel={`Cart, ${cartCount} items`}
          onPress={() => Alert.alert('Cart', 'The cart screen is not converted yet.')}>
          <Icon name="bag" color={C.ink} />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </Pressable>
      </View>
      {children}
    </View>
  );
}

// Rendered once in the root layout so every tab shares the same sheet.
export function LocationSheet() {
  const { location, setLocation, locationSheetOpen: visible, setLocationSheetOpen } = useAppState();
  const insets = useSafeAreaInsets();
  const onClose = () => setLocationSheetOpen(false);
  const pick = (k: LocationKey) => {
    setLocation(k);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose} accessibilityLabel="Close">
        <Pressable style={[styles.sheet, { paddingBottom: insets.bottom + 20 }]} onPress={() => {}}>
          <View style={styles.grab} />
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.sheetTitle}>Delivery location</Text>
            <Text style={[styles.muted, { marginBottom: 10 }]}>
              Stores show only if your address is inside their delivery radius.
            </Text>

            <Pressable style={[styles.card, styles.option]} onPress={() => pick('gulberg')}>
              <Icon name="pin" color={C.primary} />
              <Text style={[styles.bold, { color: C.primary }]}>Use my current location</Text>
            </Pressable>

            <View style={styles.search}>
              <Icon name="search" color={C.muted} />
              <TextInput
                placeholder="Search area, street or building"
                placeholderTextColor={C.muted}
                style={styles.searchInput}
                accessibilityLabel="Search area"
              />
            </View>

            <Text style={[styles.muted, styles.bold, { marginVertical: 6 }]}>Areas (sample)</Text>
            {(Object.keys(LOCATIONS) as LocationKey[]).map((k) => (
              <Pressable
                key={k}
                onPress={() => pick(k)}
                style={[styles.card, styles.option, styles.between, location === k && { borderColor: C.primary }]}
                accessibilityRole="button"
                accessibilityState={{ selected: location === k }}>
                <View style={styles.row10}>
                  <Icon name="pin" color={C.ink} />
                  <Text style={styles.bold}>{LOCATIONS[k].name}</Text>
                </View>
                {location === k && <Icon name="check" size={20} color={C.ink} />}
              </Pressable>
            ))}
            <Text style={styles.disc}>
              In the real app you can also drop a pin on a map. Try Raiwind Road to see the no-stores screen.
            </Text>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 18, paddingTop: 16, paddingBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  row10: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  between: { justifyContent: 'space-between' },
  locBtn: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44, flexShrink: 1 },
  small: { fontFamily: F.body, fontSize: 11, color: C.muted },
  locName: { fontFamily: F.head, fontSize: 15, color: C.ink },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 5,
    borderRadius: 10,
    backgroundColor: C.primary,
    borderWidth: 2,
    borderColor: C.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontFamily: F.bodyBold, fontSize: 11 },
  overlay: { flex: 1, backgroundColor: '#00000077', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: C.bg,
    maxHeight: '88%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 8,
  },
  grab: { width: 44, height: 5, borderRadius: 3, backgroundColor: C.line, alignSelf: 'center', marginTop: 4, marginBottom: 12 },
  sheetTitle: { fontFamily: F.head, fontSize: 18, color: C.ink, marginBottom: 4 },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted },
  bold: { fontFamily: F.bodyBold, fontSize: 15, color: C.ink },
  card: { backgroundColor: C.card, borderRadius: 18, borderWidth: 1.5, borderColor: C.line },
  option: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 54, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 8 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: C.card,
    borderWidth: 1.5,
    borderColor: C.line,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  searchInput: { flex: 1, minHeight: 44, fontFamily: F.body, fontSize: 15, color: C.ink },
  disc: { fontFamily: F.body, fontSize: 11, lineHeight: 15, color: C.muted, marginTop: 4 },
});
