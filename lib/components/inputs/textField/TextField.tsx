import { css } from "@emotion/css";
import { useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";

type Props = {
	onChange: (value: string) => void;
	value: string;
	type?: string;
	className?: string;
};

export function TextField({ onChange, value, className, type }: Props) {
	const context = useContext(settingsContext);

	const cssClass = css`
    background-color: ${context.colors.surface};
    color: contrast-color(${context.colors.surface});
    padding: ${context.paddingSize};
    font-size: calc(${context.fontSize} * ${context.fontRatio});
    margin: 4px;
    border: 1px solid black;
  `;

	return (
		<input
			type={type}
			value={value}
			className={`${cssClass} ${className ?? ""}`}
			onChange={(e) => onChange(e.target.value)}
		/>
	);
}
