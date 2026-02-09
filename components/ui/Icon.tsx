import { Map, Truck, Video, CheckCircle2, BarChart3, AlertTriangle, Settings, Users, Shield, MapPinned, CircleAlert, ClipboardList, Radar, ClipboardClock, MonitorPlay, OctagonAlert, SearchCheck, LayersPlus, UserRoundCheck, EyeOff, RouteOff, Unlink, LucideProps } from 'lucide-react';

export type IconName = 'map' | 'truck' | 'video' | 'chart' | 'alert' | 'check' | 'settings' | 'users' | 'shield' | 'map-pinned' | 'circle-alert' | 'clipboard-list' | 'radar' | 'clipboard-clock' | 'monitor-play' | 'octagon-alert' | 'search-check' | 'layers-plus' | 'user-round-check' | 'eye-off' | 'route-off' | 'unlink';

const iconMap: Record<string, any> = {
  map: Map,
  truck: Truck,
  video: Video,
  chart: BarChart3,
  alert: AlertTriangle,
  settings: Settings,
  users: Users,
  shield: Shield,
  'map-pinned': MapPinned,
  'circle-alert': CircleAlert,
  'clipboard-list': ClipboardList,
  radar: Radar,
  'clipboard-clock': ClipboardClock,
  'monitor-play': MonitorPlay,
  'octagon-alert': OctagonAlert,
  'search-check': SearchCheck,
  'layers-plus': LayersPlus,
  'user-round-check': UserRoundCheck,
  'eye-off': EyeOff,
  'route-off': RouteOff,
  unlink: Unlink,
  default: CheckCircle2,

};

interface IconProps extends LucideProps {
  name: string;
  className?: string;
}

export function Icon({ name, className, size = 24, ...props }: { name: string, className?: string, size?: number } & LucideProps) {
  const LucideIcon = iconMap[name as keyof typeof iconMap] || iconMap.default; // Fallback
  return <LucideIcon className={className} size={size} {...props} />;
}
