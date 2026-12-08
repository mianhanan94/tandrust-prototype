import type { ColorValue } from 'react-native';
import Svg, { Path } from 'react-native-svg';

// Line icons from the HTML prototype (24x24, 1.5 stroke).
const PATHS = {
  home: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  search: 'M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0M16 16l5 5',
  bag: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2',
  rec: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  user: 'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21c0-4 4-6 8-6s8 2 8 6z',
  pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
  store: 'M4 9l1-5h14l1 5M4 9h16v11H4zM9 20v-6h6v6',
  check: 'M5 12l5 5 9-10',
  close: 'M6 6l12 12M18 6L6 18',
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 24, color }: { name: IconName; size?: number; color: ColorValue }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d={PATHS[name]}
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// The juice glass illustration used across the prototype.
export function Glass({ color, size = 80 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Path d="M58 4l-5 38" stroke="#2A1218" strokeWidth={3} strokeLinecap="round" />
      <Path d="M28 18h44l-6 68a6 6 0 0 1-6 5H40a6 6 0 0 1-6-5z" fill="#fff" opacity={0.6} />
      <Path d="M31 38h38l-3.4 48a6 6 0 0 1-6 5H40.4a6 6 0 0 1-6-5z" fill={color} />
    </Svg>
  );
}
