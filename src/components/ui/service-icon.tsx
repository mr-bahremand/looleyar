import {
  AlertTriangle,
  Bath,
  Droplets,
  Pipette,
  Search,
  ShowerHead,
  Wind,
  Wrench,
  Timer,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  showerhead: ShowerHead,
  tanker: Droplets,
  bath: Bath,
  pipe: Pipette,
  wind: Wind,
  search: Search,
  kitchen: Droplets,
  bathtub: Bath,
  wrench: Wrench,
  pump: Droplets,
  alert: AlertTriangle,
  timer: Timer,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Wrench;
  return <Icon className={cn("size-5", className)} aria-hidden />;
}