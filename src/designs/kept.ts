import { createElement, Fragment, type ReactNode } from 'react';

/** The slivers of space that keep Nastaliq readable are places where a line may end. This keeps every word whole, so that a date goes on in a second line only between its words. */
export const kept = (text: string): ReactNode => (/[\u2009\u200a]/.test(text) ? text.split(' ').map((w, i) => createElement(Fragment, { key: i }, i > 0 && ' ', createElement('bdi', null, w))) : text);
