declare module 'cross-entry-multi-export/a' {
	interface A {
		n: number;
	}
	export class C {
		n: number;
	}

	export type { A, A as B };

	export { C as D };
}

declare module 'cross-entry-multi-export/b' {
	import type { A, C } from 'cross-entry-multi-export/a';
	export function get(x: A, y: C): number;

	export {};
}

//# sourceMappingURL=index.d.ts.map