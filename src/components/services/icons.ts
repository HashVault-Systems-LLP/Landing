// One icon per service and industry, shared by the header menu, home, hub and detail pages.
import {
  BankIcon,
  BrainIcon,
  CloudIcon,
  CreditCardIcon,
  DeviceMobileIcon,
  GlobeIcon,
  HeartbeatIcon,
  PlugsConnectedIcon,
  RocketLaunchIcon,
  ShareNetworkIcon,
  TreeStructureIcon,
} from "@phosphor-icons/react/dist/ssr";

export const serviceIcons = {
  "web-application": GlobeIcon,
  api: PlugsConnectedIcon,
  "mobile-application": DeviceMobileIcon,
  "external-network": ShareNetworkIcon,
  "internal-network-ad": TreeStructureIcon,
  cloud: CloudIcon,
  "ai-llm-mcp": BrainIcon,
} as const;

export const industryIcons = {
  banking: BankIcon,
  fintech: CreditCardIcon,
  healthcare: HeartbeatIcon,
  saas: RocketLaunchIcon,
} as const;

export const serviceIcon = (slug: string) =>
  serviceIcons[slug as keyof typeof serviceIcons] ?? GlobeIcon;
export const industryIcon = (slug: string) =>
  industryIcons[slug as keyof typeof industryIcons] ?? BankIcon;
