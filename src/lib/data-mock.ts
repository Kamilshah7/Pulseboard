export type EventType = "activation" | "churn" | "expansion" | "experiment";

export interface PulseEvent {
  id: string;
  type: EventType;
  user: string;
  segment: string;
  timestamp: string;
  value?: string;
  change?: number;
}

export const MOCK_EVENTS: PulseEvent[] = [
  {
    id: "1",
    type: "activation",
    user: "Marcos G.",
    segment: "Enterprise-Trial",
    timestamp: "2s ago",
    value: "API_KEY_CREATED",
  },
  {
    id: "2",
    type: "expansion",
    user: "Vercel Inc.",
    segment: "Pro-Annual",
    timestamp: "1m ago",
    value: "+12 Seats",
    change: 40,
  },
  {
    id: "3",
    type: "experiment",
    user: "Group B",
    segment: "Checkout-v2",
    timestamp: "5m ago",
    value: "Conv. +4.2%",
  },
  {
    id: "4",
    type: "churn",
    user: "Lumina Labs",
    segment: "Free-Tier",
    timestamp: "12m ago",
    value: "LICENSE_EXPIRED",
  },
  {
    id: "5",
    type: "activation",
    user: "Sarah K.",
    segment: "Startup-Seed",
    timestamp: "15m ago",
    value: "DASHBOARD_SHARED",
  },
];

export const MOCK_METRICS = [
  { label: "Activation Velocity", value: 84.2, suffix: "%", trend: 12.5, status: "growth" },
  { label: "Churn Volatility", value: 2.1, suffix: "%", trend: -4.2, status: "neutral" },
  { label: "Revenue Delta", prefix: "+$", value: 12.4, suffix: "k", trend: 8.1, status: "growth" },
];

export const MOCK_USER_LIFECYCLE = [
  { id: 1, event: "Signed Up", date: "2x ago", category: "lifecycle", icon: "UserPlus", meta: { method: "Google OAuth", ip: "192.168.1.1" } },
  { id: 2, event: "Completed Onboarding", date: "4h ago", category: "activation", icon: "CheckCircle", meta: { steps: 4, duration: "12m" } },
  { id: 3, event: "Created first dashboard", date: "6h ago", category: "activation", icon: "Layout", meta: { name: "Growth Q1" } },
  { id: 4, event: "Invited 3 teammates", date: "1d ago", category: "expansion", icon: "Users", meta: { roles: ["Admin", "Member", "Member"] } },
  { id: 5, event: "Reached API limit (80%)", date: "2d ago", category: "warning", icon: "AlertTriangle", meta: { limit: "1M requests" } },
  { id: 6, event: "Upgraded to Pro Plan", date: "3d ago", category: "revenue", icon: "Zap", meta: { plan: "Pro-Monthly", amount: "$99" } },
  { id: 7, event: "Created Experiment #402", date: "5d ago", category: "retention", icon: "FlaskConical", meta: { type: "A/B", variant: "Variant B" } },
  { id: 8, event: "Inactive for 3 days", date: "8d ago", category: "churn_risk", icon: "Clock", meta: { last_seen: "2024-04-01" } },
  { id: 9, event: "Rotated API Key", date: "12d ago", category: "security", icon: "Key", meta: { reason: "Security Policy" } },
  { id: 10, event: "Accessed Retention Monolith", date: "15d ago", category: "engagement", icon: "BarChart3", meta: { view: "12-month cohort" } },
];

export interface Segment {
  id: string;
  name: string;
  description: string;
  userCount: number;
  healthScore: number;
  trend: "growth" | "decline" | "neutral";
  activity: number[];
  status: string;
  color: string;
}

export const MOCK_SEGMENTS: Segment[] = [
  {
    id: "seg_1",
    name: "Enterprise Stealth",
    description: "Fortune 500 accounts in stealth evaluation mode.",
    userCount: 1240,
    healthScore: 94.2,
    trend: "growth",
    activity: [65, 78, 82, 75, 88, 94, 92],
    status: "Active",
    color: "pulse-blue",
  },
  {
    id: "seg_2",
    name: "Churn Risk: High",
    description: "Users with >50% drop in active sessions over 7 days.",
    userCount: 432,
    healthScore: 24.5,
    trend: "decline",
    activity: [45, 40, 38, 32, 28, 25, 24],
    status: "Warning",
    color: "pulse-red",
  },
  {
    id: "seg_3",
    name: "Power Users",
    description: "Top 5% of users by event volume and feature depth.",
    userCount: 890,
    healthScore: 88.7,
    trend: "growth",
    activity: [82, 85, 84, 88, 90, 89, 91],
    status: "Active",
    color: "pulse-purple",
  },
  {
    id: "seg_4",
    name: "Trial: Day 1-7",
    description: "New signups within their first week of evaluation.",
    userCount: 2150,
    healthScore: 72.1,
    trend: "neutral",
    activity: [60, 62, 65, 68, 70, 72, 71],
    status: "Active",
    color: "pulse-emerald",
  },
  {
    id: "seg_5",
    name: "Idle Champions",
    description: "Previously high-value users now in cooling period.",
    userCount: 156,
    healthScore: 45.2,
    trend: "decline",
    activity: [70, 65, 58, 52, 48, 46, 45],
    status: "Inactive",
    color: "pulse-amber",
  },
];
