import type * as Taisen from "../src/index.ts";
/** One example of the demo: the tournament it draws, and the options it draws it with. */
export interface Example {
  key: string;
  label: string;
  title: string;
  sport: Taisen.League | "wc" | "judo" | "made" | "softball";
  /** The tournament as `drawBracket` takes it. */
  data: Taisen.BracketInput & { teams: readonly Taisen.Team[] };
  options: Taisen.DrawOptions;
  titles?: Record<string, string>;
  layouts: string[];
  theme?: string;
}
export const SPORTS: readonly { key: string; label: string }[];
export function examples(T: unknown): Example[];
