import type { ReactNode } from 'react';

/** Holds together what stands in one half of a page that is halved. Everywhere else it is not there at all. */
export const Half = ({ on, className = '', children }: { on: boolean; className?: string; children: ReactNode }) => (on ? <div className={`half ${className}`}>{children}</div> : children);
