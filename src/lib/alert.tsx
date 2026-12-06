import { useSyncExternalStore } from 'react';
import { Alert as NativeAlert, Modal, Platform, Pressable, StyleSheet, View, type AlertButton } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// React Native's Alert does nothing in a web browser, so every confirmation and delete dialog would
// silently vanish. This keeps the same call shape (title, message, buttons): phones still use the
// system dialog, and the web shows an in-app one.

type Pending = { title: string; message?: string; buttons: AlertButton[] };

let pending: Pending | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function show(title: string, message?: string, buttons?: AlertButton[]) {
  if (Platform.OS !== 'web') return NativeAlert.alert(title, message, buttons);
  pending = { title, message, buttons: buttons?.length ? buttons : [{ text: 'OK' }] };
  emit();
}

export const Alert = { alert: show };

/** Mount once near the root. Renders the in-app dialog on web; renders nothing on phones. */
export function AlertHost() {
  const current = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => pending,
    () => null,
  );
  const theme = useTheme();
  if (Platform.OS !== 'web' || !current) return null;

  const close = () => {
    pending = null;
    emit();
  };
  const press = (b: AlertButton) => {
    close();
    b.onPress?.();
  };
  // Cancel goes last, like a native sheet; the others keep their order.
  const buttons = [...current.buttons.filter((b) => b.style !== 'cancel'), ...current.buttons.filter((b) => b.style === 'cancel')];

  return (
    <Modal visible transparent animationType="fade" onRequestClose={close}>
      <Pressable style={styles.backdrop} onPress={close} accessibilityLabel="Close dialog">
        <Pressable
          accessibilityRole="alert"
          onPress={() => {}}
          style={[styles.box, { backgroundColor: theme.backgroundElement, borderColor: theme.border }]}>
          <ThemedText type="smallBold" style={styles.title}>
            {current.title}
          </ThemedText>
          {current.message ? <ThemedText themeColor="textSecondary">{current.message}</ThemedText> : null}
          <View style={styles.buttons}>
            {buttons.map((b, i) => (
              <Pressable
                key={`${b.text}-${i}`}
                accessibilityRole="button"
                onPress={() => press(b)}
                style={({ pressed }) => [styles.button, { borderColor: theme.border }, pressed && { opacity: 0.6 }]}>
                <ThemedText
                  type="smallBold"
                  style={{ color: b.style === 'destructive' ? theme.danger : b.style === 'cancel' ? theme.textSecondary : theme.primary }}>
                  {b.text}
                </ThemedText>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', padding: Spacing.four },
  box: { width: '100%', maxWidth: 380, borderRadius: 20, borderWidth: 1, padding: Spacing.four, gap: Spacing.three },
  title: { fontSize: 17, lineHeight: 24 },
  buttons: { gap: Spacing.two, marginTop: Spacing.two },
  button: { borderWidth: 1, borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
});
