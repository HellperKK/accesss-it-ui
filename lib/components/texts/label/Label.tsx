import { css } from "@emotion/css";
import { useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";

type Props = {
	children: string;
	width?: string;
    className?: string
};

export function Label({ children, width, className }: Props) {
	const context = useContext(settingsContext);

	const cssClass = css`
        display: inline-block;
        font-size: calc(${context.fontSize} * ${context.fontRatio});
        margin: 0 4px;
    `;

	const style = { width: width ?? "auto" };
	return (
		<span style={style} className={`${cssClass} ${className ?? ""}`}>
			{children}
		</span>
	);
}
