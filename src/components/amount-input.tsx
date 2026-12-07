import { Platform, StyleSheet, TextInput, View, type TextStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * A browser <input> has a fixed default width (about 20 characters), which at this font size is wider
 * than the screen and pushes the ₹ sign and first digits out of view. So on web the width follows the
 * typed text. Phones already size the field to its content.
 */
const webSizing = (value: string) =>
  Platform.OS === 'web'
    ? // "ch" is the width of a "0" in the input's own font; the extra leaves room for the cursor.
      ({ width: `${Math.max(1, value.length) + 0.5}ch`, minWidth: 0, outlineStyle: 'none' } as unknown as TextStyle)
    : null;

/** The large, centered rupee amount field. */
export function AmountInput({
  value,
  onChangeText,
  autoFocus,
}: {
  value: string;
  onChangeText: (text: string) => void;
  autoFocus?: boolean;
}) {
  const theme = useTheme();
  // Very long amounts step down in size so they still fit across a small phone.
  const fontSize = value.length > 10 ? 30 : value.length > 8 ? 36 : 44;
  return (
    <View style={styles.row}>
      <ThemedText style={styles.rupee}>₹</ThemedText>
      <TextInput
        accessibilityLabel="Amount in rupees"
        value={value}
        onChangeText={onChangeText}
        placeholder="0"
        placeholderTextColor={theme.textSecondary}
        keyboardType="decimal-pad"
        autoFocus={autoFocus}
        style={[styles.input, { color: theme.text, fontSize }, webSizing(value)]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.two, maxWidth: '100%' },
  rupee: { fontFamily: Type.display, fontSize: 36, lineHeight: 44 },
  input: { fontFamily: Type.displayHeavy, minWidth: 80, flexShrink: 1, paddingVertical: 0, paddingHorizontal: 0 },
});
