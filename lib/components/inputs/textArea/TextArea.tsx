import { css } from "@emotion/css";
import { useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";

type Props = {
	onChange: (value: string) => void;
	value: string;
	className?: string;
};

export function TextArea({ onChange, value, className }: Props) {
	const context = useContext(settingsContext);

	const cssClass = css`
    background-color: ${context.colors.surface};
    color: contrast-color(${context.colors.surface});
    padding: ${context.paddingSize};
    font-size: calc(${context.fontSize} * ${context.fontRatio});
    margin: 4px;
    border: 1px solid black;
    resize: none;
  `;

	return (
		<textarea
			spellCheck="false"
			className={`${cssClass} ${className ?? ""}`}
			value={value}
			onChange={(e) => onChange(e.target.value)}
		/>
	);
}
