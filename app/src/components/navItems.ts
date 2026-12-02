import type { View } from '../hooks/useNav';
import type { IconName } from './Icon';

/** Sidebar order. Also used for the top bar title and search. */
export const NAV: { view: View; label: string; icon: IconName }[] = [
  { view: 'leader', label: 'Leadership overview', icon: 'grid' },
  { view: 'overview', label: 'Team overview', icon: 'users' },
  { view: 'delivery', label: 'Delivery', icon: 'flag' },
  { view: 'quality', label: 'Quality & stability', icon: 'shield' },
  { view: 'health', label: 'Team health', icon: 'heart' },
  { view: 'guide', label: 'KPI guide', icon: 'book' },
];
