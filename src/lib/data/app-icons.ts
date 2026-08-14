import {
  Activity,
  Boxes,
  CloudUpload,
  FileSpreadsheet,
  Gauge,
  Headset,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type AppIconName =
  | "headset"
  | "boxes"
  | "gauge"
  | "cloud"
  | "shield"
  | "wallet"
  | "docs"
  | "activity";

export const appIcons: Record<AppIconName, LucideIcon> = {
  headset: Headset,
  boxes: Boxes,
  gauge: Gauge,
  cloud: CloudUpload,
  shield: ShieldCheck,
  wallet: Wallet,
  docs: FileSpreadsheet,
  activity: Activity,
};
