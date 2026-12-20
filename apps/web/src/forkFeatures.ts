/**
 * Upstream features T3 Code (Asterisk) turns off. Each switch is read where the feature starts,
 * so the upstream code stays in place, merges cleanly, and its own tests can turn it back on.
 */
export const forkFeatures = {
  /** The browser or device preview floating over the chat, and its pop-out window. */
  floatingPreview: false,
};
