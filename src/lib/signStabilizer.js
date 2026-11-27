import { isNoneLabel } from "./signLabels";

/**
 * Turns a noisy per-frame prediction stream into discrete sign commits.
 * A sign is committed once it has been held for `holdMs` with a score of at
 * least `minScore`. The same sign is not committed again until the hand is
 * lowered or a different sign appears, so double letters need a short release.
 */
export function createSignStabilizer({ holdMs = 700, minScore = 0.6 } = {}) {
  let candidate = null;
  let since = 0;
  let locked = false;

  const reset = () => {
    candidate = null;
    since = 0;
    locked = false;
  };

  /**
   * @param {string|null} label  top label for this frame (null = no hand)
   * @param {number} score       confidence 0..1
   * @param {number} now         timestamp in ms
   * @returns {{ label: string|null, progress: number, committed: string|null }}
   */
  const push = (label, score, now) => {
    if (isNoneLabel(label) || score < minScore) {
      reset();
      return { label: null, progress: 0, committed: null };
    }

    if (label !== candidate) {
      candidate = label;
      since = now;
      locked = false;
    }

    const progress = locked ? 1 : Math.min((now - since) / holdMs, 1);

    if (!locked && progress >= 1) {
      locked = true;
      return { label, progress: 1, committed: label };
    }
    return { label, progress, committed: null };
  };

  return { push, reset };
}
