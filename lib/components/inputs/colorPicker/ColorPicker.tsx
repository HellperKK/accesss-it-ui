import { css } from "@emotion/css";
import { type InputHTMLAttributes, useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";

type Props = InputHTMLAttributes<HTMLInputElement>;

export function ColorPicker({ className, ...rest }: Props) {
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
			className={`${cssClass} ${className ?? ""}`}
			{...rest}
		/>
	);
}
