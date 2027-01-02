import type { ReactNode } from 'react';
import { useShare } from './room';

/** On a screen that lies on its side this is one of the columns of a page. Upright it is nothing: what it holds follows one under the other. */
export function Part({ of, on = true, children }: { /** Its name, for the styles. */ of: string; /** False in the designs that do without. */ on?: boolean; children: ReactNode }) {
  return useShare().side && on ? <div className={`part ${of}`}>{children}</div> : <>{children}</>;
}
