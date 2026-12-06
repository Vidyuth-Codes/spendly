import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { dayLabel, fromISODate, toISODate } from '@/lib/dates';

/** A date button that opens the platform's own picker. The value is a YYYY-MM-DD string; future dates are not allowed. */
export function DateField({ value, onChange }: { value: string; onChange: (iso: string) => void }) {
  const theme = useTheme();
  const [showIosPicker, setShowIosPicker] = useState(false);

  const open = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: fromISODate(value),
        mode: 'date',
        maximumDate: new Date(),
        onChange: (event, picked) => {
          if (event.type === 'set' && picked) onChange(toISODate(picked));
        },
      });
    } else {
      setShowIosPicker((v) => !v);
    }
  };

  return (
    <View style={styles.wrap}>
      <Pressable
        accessibilityRole="button"
        onPress={open}
        style={[styles.button, { backgroundColor: theme.backgroundElement, borderColor: theme.border }]}>
        <Ionicons name="calendar-outline" size={20} color={theme.textSecondary} />
        <ThemedText>{dayLabel(value)}</ThemedText>
      </Pressable>
      {showIosPicker && Platform.OS === 'ios' ? (
        <DateTimePicker
          value={fromISODate(value)}
          mode="date"
          display="inline"
          maximumDate={new Date()}
          onChange={(_e, picked) => picked && onChange(toISODate(picked))}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Spacing.two },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    paddingVertical: 14,
  },
});
