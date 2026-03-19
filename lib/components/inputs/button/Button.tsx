import type { PropsWithChildren } from "react";
import { useContext, useState } from "react";
import "./button.scss";
import { css } from "@emotion/css";
import { settingsContext } from "../../../colors/settingsContext";
import { ignore } from "../../../utils/ignore";

type Props = PropsWithChildren<{
	onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
	className?: string;
	type?: "button" | "submit" | "reset";
	disabled?: boolean;
}>;

export function Button({
	children,
	onClick,
	className,
	type,
	disabled,
}: Props) {
	const context = useContext(settingsContext);
	const [isDisabled, setIsDisabled] = useState(false);

	const cssClass = css`
    .button {
    position: relative;
    font-size: calc(${context.fontSize} * ${context.fontRatio});
    background-color: ${context.colors.primary};
    color: ${context.colors.textPrimary};
    padding: ${context.paddingSize};
    margin: 4px;
    border: none;
    cursor: pointer;
    text-align: center;

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }`;

	return (
		<button
			type={type ?? "button"}
			disabled={disabled || isDisabled}
			className={`${cssClass} ${className ?? ""}`}
			onClick={(e) => {
				if (!isDisabled) {
					(onClick ?? ignore)(e);
					setIsDisabled(() => true);
					setTimeout(() => setIsDisabled(() => false), context.clickDelay);
				}
			}}
		>
			{children}
		</button>
	);
}
