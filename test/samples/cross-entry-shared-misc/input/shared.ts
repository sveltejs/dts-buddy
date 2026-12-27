export interface Def {
	name: string;
}

export interface Foo {
	x: number;
}

export declare const Foo: { make(x: number): Foo };
