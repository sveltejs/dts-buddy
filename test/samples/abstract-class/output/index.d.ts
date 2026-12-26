declare module 'abstract-class' {
	export abstract class Base {
		protected abstract readonly type: string;
	}
	abstract class Hidden {
		abstract run(): void;
	}
	export class Concrete extends Hidden {
		run(): void;
	}
	export default abstract class DefaultBase {
		abstract run(): void;
	}

	export {};
}

//# sourceMappingURL=index.d.ts.map
