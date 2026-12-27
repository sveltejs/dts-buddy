declare module 'cross-entry-shared-misc/a' {
	import type { Stats } from 'node:fs';
	export function size(stats: Stats, foo: Foo): number;
	interface Def {
		name: string;
	}
	export interface Foo {
		x: number;
	}
	export const Foo: {
		make(x: number): Foo;
	};

	export type { Def as default, Def };

	export {};
}

declare module 'cross-entry-shared-misc/b' {
	import type { Stats } from 'node:fs';
	import type { Def, Foo } from 'cross-entry-shared-misc/a';
	export function describe(def: Def, foo: Foo, stats: Stats): string;

	export {};
}

//# sourceMappingURL=index.d.ts.map