import { useEffect, useState } from "react";

/**
 * Returns true once a request has been pending for `delayMs`, so the UI can
 * reassure the user during the test API's ~30s cold start.
 */
export const useSlowRequestHint = (active: boolean, delayMs = 3500): boolean => {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (!active) {
      setSlow(false);
      return;
    }
    const id = window.setTimeout(() => setSlow(true), delayMs);
    return () => window.clearTimeout(id);
  }, [active, delayMs]);

  return slow;
};
