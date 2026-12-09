// One icon per service, industry and use case, shared by the header menu, home, hub and
// detail pages.
import {
  BankIcon,
  BrainIcon,
  CloudArrowUpIcon,
  CloudIcon,
  CreditCardIcon,
  DeviceMobileIcon,
  GlobeIcon,
  HandshakeIcon,
  HeartbeatIcon,
  PlugsConnectedIcon,
  RobotIcon,
  RocketIcon,
  RocketLaunchIcon,
  SealCheckIcon,
  ShareNetworkIcon,
  ShieldWarningIcon,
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

export const solveIcons = {
  "ai-exposure": RobotIcon,
  exploitability: ShieldWarningIcon,
  remediation: SealCheckIcon,
} as const;

export const useCaseIcons = {
  "audit-compliance": SealCheckIcon,
  "pre-launch": RocketIcon,
  "enterprise-deals": HandshakeIcon,
  "ai-features": RobotIcon,
  "cloud-migration": CloudArrowUpIcon,
  "ransomware-readiness": ShieldWarningIcon,
} as const;

export const serviceIcon = (slug: string) =>
  serviceIcons[slug as keyof typeof serviceIcons] ?? GlobeIcon;
export const industryIcon = (slug: string) =>
  industryIcons[slug as keyof typeof industryIcons] ?? BankIcon;
export const useCaseIcon = (slug: string) =>
  useCaseIcons[slug as keyof typeof useCaseIcons] ?? SealCheckIcon;
export const solveIcon = (slug: string) =>
  solveIcons[slug as keyof typeof solveIcons] ?? ShieldWarningIcon;
