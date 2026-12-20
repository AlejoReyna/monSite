/**
 * Which model answers the terminal assistant, chosen entirely by environment variables.
 *
 * - `openai`: OpenAI's Responses API (`OPENAI_API_KEY`, optional `OPENAI_BASE_URL`, `OPENAI_MODEL`).
 * - `kimi`: Moonshot's Kimi over chat completions (`MOONSHOT_API_KEY` or `KIMI_API_KEY`,
 *   optional `KIMI_BASE_URL`, `KIMI_MODEL`).
 * - `compatible`: any OpenAI-compatible chat-completions endpoint, such as a self-hosted gateway
 *   (`CHAT_BASE_URL`, `CHAT_MODEL`, optional `CHAT_API_KEY`, `CHAT_MAX_TOKENS`).
 *
 * `CHAT_PROVIDER` picks one. Without it, a `CHAT_BASE_URL` means `compatible`, a Moonshot key
 * means `kimi`, and anything else means `openai`.
 */
export type ChatProvider = "openai" | "kimi" | "compatible";

export type ChatProviderConfig = {
  provider: ChatProvider;
  /** `responses` for OpenAI; every other provider speaks chat completions. */
  api: "responses" | "chat-completions";
  apiKey: string | undefined;
  baseURL?: string;
  model: string;
  maxTokens?: number;
  /** Provider-specific fields sent with each chat-completions request. */
  extraParams?: Record<string, unknown>;
  /** False when a required variable is missing; the route answers 503 instead of calling out. */
  ready: boolean;
};

type Env = Record<string, string | undefined>;

const clean = (value: string | undefined) => value?.trim() || undefined;

export function resolveProviderName(env: Env = process.env): ChatProvider {
  const chosen = clean(env.CHAT_PROVIDER)?.toLowerCase();
  if (chosen === "openai" || chosen === "kimi") return chosen;
  if (chosen === "compatible" || chosen === "custom") return "compatible";
  if (clean(env.CHAT_BASE_URL)) return "compatible";
  return clean(env.MOONSHOT_API_KEY) || clean(env.KIMI_API_KEY) ? "kimi" : "openai";
}

export function resolveChatProvider(env: Env = process.env): ChatProviderConfig {
  const provider = resolveProviderName(env);
  if (provider === "kimi") {
    const apiKey = clean(env.MOONSHOT_API_KEY) ?? clean(env.KIMI_API_KEY);
    return {
      provider,
      api: "chat-completions",
      apiKey,
      baseURL: clean(env.KIMI_BASE_URL) ?? "https://api.moonshot.ai/v1",
      model: clean(env.KIMI_MODEL) ?? "kimi-k2.6",
      maxTokens: 900,
      // K2.6 "thinking" makes a portfolio chat slow; never send `temperature`, K2.6 rejects it.
      extraParams: { thinking: { type: "disabled" } },
      ready: !!apiKey,
    };
  }
  if (provider === "compatible") {
    const baseURL = clean(env.CHAT_BASE_URL);
    const model = clean(env.CHAT_MODEL) ?? "";
    const maxTokens = Number.parseInt(clean(env.CHAT_MAX_TOKENS) ?? "", 10);
    return {
      provider,
      api: "chat-completions",
      // Some self-hosted gateways take no key; the SDK still needs a non-empty string.
      apiKey: clean(env.CHAT_API_KEY) ?? (baseURL ? "not-needed" : undefined),
      baseURL,
      model,
      maxTokens: Number.isFinite(maxTokens) && maxTokens > 0 ? maxTokens : 900,
      ready: !!baseURL && !!model,
    };
  }
  const apiKey = clean(env.OPENAI_API_KEY);
  return {
    provider,
    api: "responses",
    apiKey,
    baseURL: clean(env.OPENAI_BASE_URL),
    model: clean(env.OPENAI_MODEL) ?? "gpt-5-nano",
    ready: !!apiKey,
  };
}
