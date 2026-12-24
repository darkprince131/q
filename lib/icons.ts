import {
  Broadcast, Brain, Briefcase, CalendarCheck, ChartLineUp, Chalkboard, ClipboardText, Cloud, CloudArrowUp, Coins, Cube, Database, Factory, Fingerprint, Gauge,
  Gear, GraduationCap, Handshake, HardDrives, Headset, Lightning, LockKey, MagnifyingGlass, Megaphone, Network, Package, PlugsConnected, Pulse, Scales, ShieldCheck,
  Siren, SlidersHorizontal, SquaresFour, Stack, Timer, TreeStructure, Truck, UsersThree, VideoCamera, Wall, Wrench,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";

/* First match wins, so specific phrases sit above general ones. */
const MAP: [RegExp, Icon][] = [
  [/video conf/i, VideoCamera], [/classroom/i, Chalkboard], [/architecture review/i, TreeStructure], [/network/i, Network], [/virtualization/i, Cube],
  [/benchmark/i, Gauge], [/solution engineering/i, Wrench], [/server/i, HardDrives], [/audit/i, ClipboardText],
  [/migration/i, CloudArrowUp], [/hosting/i, Cloud], [/cost/i, Coins], [/modernization/i, Lightning], [/cloud security/i, LockKey], [/hybrid/i, Stack],
  [/deployment/i, Package], [/inventory/i, Package], [/payroll|api|integration/i, PlugsConnected], [/planning/i, CalendarCheck], [/finance/i, ChartLineUp], [/verification/i, Fingerprint],
  [/unified management/i, SquaresFour], [/enterprise-grade/i, ShieldCheck], [/rugged/i, Factory], [/scheduling/i, Timer], [/logistics/i, Truck], [/safety/i, ShieldCheck],
  [/managed detection/i, Pulse], [/incident response/i, Siren], [/firewall/i, Wall], [/data loss/i, Database], [/vulnerability/i, MagnifyingGlass], [/zero trust/i, LockKey], [/awareness/i, Megaphone], [/security architecture/i, ShieldCheck],
  [/^skilled/i, Brain], [/staffing/i, SlidersHorizontal], [/training/i, GraduationCap], [/unskilled/i, UsersThree], [/recruitment/i, Handshake], [/compliance/i, Scales],
  [/24x7/i, Headset], [/proactive/i, Wrench], [/asset/i, Briefcase], [/helpdesk/i, Headset], [/performance/i, Gauge], [/report/i, ChartLineUp], [/monitor/i, Broadcast],
];
export const iconFor = (t: string): Icon => MAP.find(([r]) => r.test(t))?.[1] ?? Gear;
