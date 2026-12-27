declare module 'cross-entry-shared-types/a' {
	export function open(opts: Opts): Id;

	export function size(extra: Extra): number;
	type Id = string | number;

	type Opts = {
		id: Id;
		label?: string;
	};

	type Extra = {
		n: number;
	};

	export type { Opts };

	export {};
}

declare module 'cross-entry-shared-types/b' {
	import type { Opts } from 'cross-entry-shared-types/a';
	export function reopen(opts: Opts): string | undefined;

	export {};
}

//# sourceMappingURL=index.d.ts.map