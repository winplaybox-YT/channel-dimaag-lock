/**
 * Dimaag Lock channel config, ported from the "dimaag-lock" entry of Winplaybox/Remotion channels/channels.ts.
 * Published posts depend on these exact strings: tests/parity.test.ts checks posts 1-60 against the live repo.
 */
import { codeLockAnswerComment, codeLockForDay, codeLockVoiceLines, type CodeLock } from "@winplaybox/style-neon-arcade";
import { lookFor } from "./looks";
import { dateOfPost, SLOTS, START_DATE } from "./schedule";

export const CHANNEL = {
  id: "dimaag-lock",
  name: "Dimaag Lock",
  composition: "CodeLock",
  startDate: START_DATE,
  slots: SLOTS,
  youtubeHandle: "@DimaagLock",
  youtubeTokenSecret: "YT_TOKEN_DIMAAG_LOCK",
  metaSecretPrefix: "META_DIMAAG_LOCK",
  pinterestSecretPrefix: "PINTEREST_DIMAAG_LOCK",
  answerInNextFrom: 1,
} as const;

export interface PostMeta { title: string; description: string; tags: string[]; caption: string; language: string; categoryId: string }

/** Render props for post n, with its channel look. */
export function resolve(n: number): CodeLock {
  const p = codeLockForDay(n);
  const style = lookFor(n, dateOfPost(n));
  return style ? { ...p, style } : p;
}

export const voice = (n: number) => codeLockVoiceLines(codeLockForDay(n));

export const answer = (n: number): string => codeLockAnswerComment(codeLockForDay(n));

export function meta(n: number): PostMeta {
  const p = codeLockForDay(n);
  return {
    title: `Can You Crack This ${p.digits}-Digit Code? 🔐 | Dimaag Lock #${n} #shorts`,
    description: `Five clues. One secret code. Can you solve it before the timer ends?\nComment your answer — the solution appears in the next puzzle.\n\nFollow @DimaagLock for daily brain challenges.\n#DimaagLock #CodeCracker #BrainTeaser #LogicPuzzle #Shorts`,
    tags: ["code cracker", "code breaking puzzle", "logic puzzle", "brain teaser", "number puzzle", "riddle", "shorts"],
    caption: `🔐 Can you crack puzzle #${n}? Five clues. One secret code. Comment your answer!\nFollow @DimaagLock for the next challenge.\n#DimaagLock #CodeCracker #BrainTeaser #Reels`,
    language: "en",
    categoryId: "20",
  };
}
