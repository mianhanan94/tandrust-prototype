import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { C, F } from '@/constants/tandrust';

/** Labelled text input with an optional error line (prototype .field). */
export function Field({ label, error, style, ...input }: TextInputProps & { label: string; error?: string }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={C.muted}
        style={[styles.input, input.multiline && { minHeight: 72, textAlignVertical: 'top' }, error && styles.inputErr, style]}
        {...input}
      />
      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 6, marginBottom: 12 },
  label: { fontFamily: F.bodyBold, fontSize: 13, color: C.ink },
  input: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: C.line,
    backgroundColor: C.card,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontFamily: F.body,
    fontSize: 15,
    color: C.ink,
  },
  inputErr: { borderColor: C.primary },
  error: { fontFamily: F.bodyBold, fontSize: 12, color: C.primary },
});
