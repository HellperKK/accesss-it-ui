import { css } from "@emotion/css";
import { useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";

type Props = {
	children: string;
	className?: string;
};

export function Text({ children, className }: Props) {
	const context = useContext(settingsContext);

	const cssClass = css`
        font-size: calc(${context.fontSize} * ${context.fontRatio});
        margin: 0 4px;
    `;

	return <p className={`${cssClass} ${className ?? ""}`}>{children}</p>;
}
