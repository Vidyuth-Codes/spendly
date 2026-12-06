import { createElement } from 'react';

import { Type } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useTheme } from '@/hooks/use-theme';
import { todayISO } from '@/lib/dates';

/** The browser's own date input. The value is a YYYY-MM-DD string; future dates are not allowed. */
export function DateField({ value, onChange }: { value: string; onChange: (iso: string) => void }) {
  const theme = useTheme();
  const scheme = useColorScheme();

  return createElement('input', {
    type: 'date',
    value,
    max: todayISO(),
    'aria-label': 'Date',
    onChange: (e: { target: { value: string } }) => {
      if (e.target.value) onChange(e.target.value); // ignore the empty value a cleared field reports
    },
    style: {
      boxSizing: 'border-box',
      width: '100%',
      padding: '14px 16px',
      fontSize: 16,
      fontFamily: Type.body,
      color: theme.text,
      backgroundColor: theme.backgroundElement,
      border: `1px solid ${theme.border}`,
      borderRadius: 12,
      colorScheme: scheme === 'dark' ? 'dark' : 'light', // makes the calendar popup match the theme
    },
  });
}
