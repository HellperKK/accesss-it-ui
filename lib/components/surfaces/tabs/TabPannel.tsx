import type { PropsWithChildren } from "react";

type Props = PropsWithChildren<{
	title: string;
}>;

export function TabPannel({ children }: Props) {
	return (
		<>
			{children}
		</>
	);
}
