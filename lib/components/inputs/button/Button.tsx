import { css } from "@emotion/css";
import type { ButtonHTMLAttributes, ForwardedRef, PropsWithChildren } from "react";
import { forwardRef, useContext, useState } from "react";
import { settingsContext } from "../../../colors/settingsContext";
import { ignore } from "../../../utils/ignore";

type Props = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>;

export const Button = forwardRef(function Button(
	{
		children,
		onClick,
		className,
		type,
		disabled,
		...rest
	}: Props,
	ref: ForwardedRef<HTMLButtonElement>,
) {
	const context = useContext(settingsContext);
	const [isDisabled, setIsDisabled] = useState(false);

	const cssClass = css`
    position: relative;
    font-size: calc(${context.fontSize} * ${context.fontRatio});
    background-color: ${context.colors.primary};
    color: contrast-color(${context.colors.primary});
    padding: ${context.paddingSize};
    margin: 4px;
    border: none;
    cursor: pointer;
    text-align: center;

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  `;

	return (
		<button
			ref={ref}
			type={type ?? "button"}
			disabled={disabled}
			className={`${cssClass} ${className ?? ""}`}
			onClick={(e) => {
				if (!isDisabled) {
					(onClick ?? ignore)(e);
					setIsDisabled(() => true);
					setTimeout(() => setIsDisabled(() => false), context.clickDelay);
				}
			}}
			{...rest}
		>
			{children}
		</button>
	);
});

Button.displayName = "Button";
