import type { Stats } from 'node:fs';
import type { Def } from '../shared.js';
import { Foo } from '../shared.js';

export type { Def as default };

export function size(stats: Stats, foo: Foo): number {
	return stats.size + foo.x;
}
