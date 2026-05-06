import {
  Wrench,
  PlusCircle,
  Flame,
  ShieldCheck,
  Wind,
  Building,
  Droplet,
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  wrench: Wrench,
  "plus-circle": PlusCircle,
  flame: Flame,
  "shield-check": ShieldCheck,
  wind: Wind,
  building: Building,
  droplet: Droplet,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] || Wrench;
  return <Icon className={className} />;
}

export {
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  ChevronRight,
  Menu,
  X,
  Wrench,
  ShieldCheck,
};
