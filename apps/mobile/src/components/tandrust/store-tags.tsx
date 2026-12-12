import { StyleSheet, Text, View } from 'react-native';

import { C, F } from '@/constants/tandrust';

type Tone = 'green' | 'pink' | 'grey';

export function Tag({ label, tone = 'pink' }: { label: string; tone?: Tone }) {
  return (
    <View style={[styles.tag, styles[tone]]}>
      <Text style={[styles.text, styles[`${tone}Text`]]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  text: { fontFamily: F.bodyBold, fontSize: 11 },
  green: { backgroundColor: C.greenTagBg },
  greenText: { color: C.greenTagText },
  pink: { backgroundColor: C.tint },
  pinkText: { color: C.primary },
  grey: { backgroundColor: C.greyTagBg },
  greyText: { color: C.greyTagText },
});
