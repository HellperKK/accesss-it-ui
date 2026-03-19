import { css } from "@emotion/css";
import type { PropsWithChildren } from "react";

type Props = PropsWithChildren<{
	columns: number;
	rows: number;
	className?: string;
}>;

export function GridLayout({ children, columns, rows, className }: Props) {
	const cssClass = css`
		display: grid;
		height: 100%;
		grid-template-columns: repeat(${columns}, 1fr);
		grid-template-rows: repeat(${rows}, 1fr);
	`;
	
	return (
		<div className={`${cssClass} ${className ?? ""}`}>
			{children}
		</div>
	);
}
