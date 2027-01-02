import { useEffect, useState } from 'react';

/** Draws a heading again once its lettering has arrived, since what fits is measured with it. Gives how often some has. */
export function useLettering() {
  const [times, again] = useState(0);
  useEffect(() => {
    let on = true;
    const fonts = document.fonts, tell = () => { if (on) again((n) => n + 1); };
    fonts?.ready.then(tell); fonts?.addEventListener?.('loadingdone', tell);
    return () => { on = false; fonts?.removeEventListener?.('loadingdone', tell); };
  }, []);
  return times;
}
