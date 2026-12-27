import type { Stats } from 'node:fs';
import type { Def } from '../shared.js';
import { Foo } from '../shared.js';

export function describe(def: Def, foo: Foo, stats: Stats): string {
	return def.name + foo.x + stats.isDirectory();
}
