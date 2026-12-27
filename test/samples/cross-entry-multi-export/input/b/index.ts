import type { X, Y } from '../shared.js';

export function get(x: X, y: Y): number {
	return x.n + y.n;
}
