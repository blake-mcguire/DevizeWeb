import { parse as parseYaml } from "yaml";

/**
 * Reads radar/sources.yaml and radar/mission.yaml (the two files Blake edits) into
 * checked objects. A bad line is reported with its source's name rather than
 * failing silently: a typo in one source drops that source and says so on the
 * admin page, and the rest of the run goes ahead.
 */

export type SourceType = "primary" | "news" | "roundup";
/**
 * The digest's two sections. "ready": products and features a business can switch on
 * now. "frontier": research, techniques, new models, startup launches and practitioner
 * write-ups, the cutting edge Blake translates into business insight himself. (Blake,
 * 2026-12-14: "I need the knitty gritty stuff not just product developments.")
 */
export type Lane = "ready" | "frontier";

export type Source = {
  name: string;
  url: string;
  type: SourceType;
  weight: number;
  enabled: boolean;
  /** The section its stories usually belong in. Claude can move a story to the other. */
  lane: Lane;
  /** For general feeds (Hacker News): keep only stories that match a frontier topic. */
  topicsOnly: boolean;
};

export type Frontier = {
  maxItems: number;
  /** What the frontier is about. Ranks frontier stories; Hacker News keeps only these. */
  topics: string[];
  /** Words that mark research or cutting-edge work; they pull a story off a product feed into the frontier. */
  signals: string[];
  excludeSignals: string[];
};

export type Mission = {
  mission: string;
  audience: string;
  businessFunctions: string[];
  /** Kinds of business Claude writes industry angles for (see score.ts). */
  industries: string[];
  tools: string[];
  includeSignals: string[];
  excludeSignals: string[];
  maxItems: number;
  lookbackDays: number;
  frontier: Frontier;
};

const TYPES: SourceType[] = ["primary", "news", "roundup"];

function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.map((v) => String(v ?? "").trim()).filter(Boolean) : [];
}

export function parseSources(text: string): { sources: Source[]; problems: string[] } {
  const data = parseYaml(text) as { sources?: unknown } | null;
  const list = Array.isArray(data?.sources) ? data.sources : [];
  const problems: string[] = [];
  const sources: Source[] = [];
  list.forEach((raw, i) => {
    const s = (raw ?? {}) as Record<string, unknown>;
    const name = String(s.name ?? "").trim() || `Source #${i + 1}`;
    const url = String(s.url ?? "").trim();
    const type = String(s.type ?? "news").trim() as SourceType;
    const weight = Number(s.weight ?? 1);
    const laneText = String(s.lane ?? "ready").trim().toLowerCase();
    const lane: Lane = laneText === "frontier" ? "frontier" : "ready";
    if (!/^https?:\/\//.test(url)) return problems.push(`${name}: the url is missing or not a web address.`);
    if (!TYPES.includes(type)) return problems.push(`${name}: type must be primary, news or roundup (it says "${type}").`);
    if (!Number.isFinite(weight) || weight < 1 || weight > 3) return problems.push(`${name}: weight must be 1, 2 or 3.`);
    if (!["ready", "product", "frontier"].includes(laneText)) problems.push(`${name}: lane must be ready or frontier (it says "${laneText}"); using ready.`);
    sources.push({ name, url, type, weight, enabled: s.enabled !== false, lane, topicsOnly: s.topics_only === true });
  });
  if (!list.length) problems.push("sources.yaml lists no sources.");
  return { sources, problems };
}

/** Used when mission.yaml lists no industries. */
/** The industry hubs (src/lib/hubs/industries.ts), so each angle maps to a hub. */
export const DEFAULT_INDUSTRIES = [
  "Accounting firms", "Tax firms", "Audit firms", "Insurance agencies", "Healthcare practices (dental, medical, therapy)",
  "Logistics companies", "Home service businesses (HVAC, plumbing, electrical, roofing)", "Construction companies", "Ecommerce brands",
  "Coaching businesses", "Info product businesses (courses, memberships)", "SaaS companies", "Law firms",
];

/** Used when mission.yaml has no frontier section. */
export const DEFAULT_FRONTIER_TOPICS = [
  "AI", "LLM", "LLMs", "model", "models", "agent", "agents", "agentic", "reasoning", "open source", "open-source", "open weights",
  "fine-tuning", "RAG", "retrieval", "embeddings", "inference", "GPU", "voice", "speech", "multimodal", "computer use", "MCP",
  "automation", "machine learning", "neural", "transformer", "evals", "benchmark", "paper", "research", "GPT", "Claude", "Gemini",
  "OpenAI", "Anthropic", "DeepMind", "Llama", "Mistral", "Qwen", "DeepSeek", "Launch HN", "YC",
];

export const DEFAULT_FRONTIER_SIGNALS = [
  "research", "paper", "study", "benchmark", "evals", "open source", "open-source", "open weights", "technique", "dataset",
  "architecture", "fine-tuning", "experiment", "preprint", "arXiv", "Launch HN", "how we built",
  "case study", "customer story", "deployed", "in production",
];

function count(value: unknown, fallback: number, max: number): number {
  const n = Number(value ?? fallback);
  return Number.isFinite(n) && n > 0 ? Math.min(Math.round(n), max) : fallback;
}

export function parseMission(text: string): Mission {
  const d = (parseYaml(text) ?? {}) as Record<string, unknown>;
  const maxItems = Number(d.max_items ?? 15);
  const lookbackDays = Number(d.lookback_days ?? 7);
  const f = (d.frontier ?? {}) as Record<string, unknown>;
  const topics = strings(f.topics);
  const signals = strings(f.signals);
  return {
    mission: String(d.mission ?? "").trim(),
    audience: String(d.audience ?? "").trim(),
    businessFunctions: strings(d.business_functions),
    industries: strings(d.industries).length ? strings(d.industries) : DEFAULT_INDUSTRIES,
    tools: strings(d.tools_smbs_use),
    includeSignals: strings(d.include_signals),
    excludeSignals: strings(d.exclude_signals),
    maxItems: Number.isFinite(maxItems) && maxItems > 0 ? Math.min(Math.round(maxItems), 50) : 15,
    lookbackDays: Number.isFinite(lookbackDays) && lookbackDays > 0 ? Math.min(Math.round(lookbackDays), 60) : 7,
    frontier: {
      maxItems: count(f.max_items, 10, 50),
      topics: topics.length ? topics : DEFAULT_FRONTIER_TOPICS,
      signals: signals.length ? signals : DEFAULT_FRONTIER_SIGNALS,
      excludeSignals: strings(f.exclude_signals),
    },
  };
}
