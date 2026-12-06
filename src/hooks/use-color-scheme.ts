import { useColorScheme as useSystemColorScheme } from 'react-native';

import { useThemePreference } from '@/lib/theme-preference';

/**
 * The scheme the app should render in: the person's choice from Settings (light or dark), or the
 * device's own setting when they chose System. Done here rather than through the OS so it also
 * works in a browser, where React Native cannot override the scheme.
 */
export function useColorScheme() {
  const system = useSystemColorScheme();
  const { preference } = useThemePreference();
  return preference === 'system' ? system : preference;
}
