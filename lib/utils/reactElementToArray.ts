import type { JSXElementConstructor, ReactElement } from "react";

export function reactElementToArray<
	P,
// biome-ignore lint/suspicious/noExplicitAny: uses react definition
	T extends string | JSXElementConstructor<any>,
>(
	node: ReactElement<P, T> | ReactElement<P, T>[] | undefined,
): ReactElement<P, T>[] {
	if (node === undefined) {
		return [];
	}

	if (Array.isArray(node)) {
		return node;
	}

	return [node];
}
