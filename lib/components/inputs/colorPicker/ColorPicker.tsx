import { css } from "@emotion/css";
import { useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";

type Props = {
	className?: string;
	value: string;
	onChange: (value: string) => void;
};

export function ColorPicker({ onChange, value, className }: Props) {
	const context = useContext(settingsContext);

	const cssClass = css`
    background-color: ${context.colors.primary};
    color: contrast-color(${context.colors.primary});
    padding: ${context.paddingSize};
    margin: 4px;
    border: none;
    cursor: pointer;
    text-align: center;
  `;

	return (
		<input
			type="color"
			value={value}
			className={`${cssClass} ${className ?? ""}`}
			onChange={(e) => onChange(e.target.value)}
		/>
	);
}
