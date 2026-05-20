export function separate<A>(
	values: ReadonlyArray<A>,
	separator: (index: number) => A,
): Array<A> {
	if (values.length === 0) {
		return [];
	}

	const result: Array<A> = [values[0]];

	for (let index = 1; index < values.length; index += 1) {
		result.push(separator(index));
		result.push(values[index]);
	}

	return result;
}
