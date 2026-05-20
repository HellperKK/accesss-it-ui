import { css } from "@emotion/css";
import { type PropsWithChildren, useContext, useState } from "react";
import { settingsContext } from "../../../colors/settingsContext";
import { Button } from "../../inputs/button/Button";

type Props = PropsWithChildren<{
	label: string;
	className?: string;
}>;

export function Accordion({ label, children, className }: Props) {
	const [isActive, setIsActive] = useState(false);
	const context = useContext(settingsContext);

	const cssClass = css`
        .accordion-title {
            display: block;  
            width: 100%;
            border: none;
            text-align: start;
            padding: ${context.paddingSize};
            background-color: ${context.colors.primary};
            color: contrast-color(${context.colors.primary});
            font-size: calc(${context.fontSize} * ${context.fontRatio});
            cursor: pointer;
        }
    `;

	const icon = isActive ? ">" : "v";

	return (
		<div className={`${cssClass} ${className ?? ""}`}>
			<button
                type="button"
				className="accordion-title"
				onClick={() => setIsActive((active) => !active)}
			>
				{icon} {label}
			</button>
			{isActive && <div className="accordion-body">{children}</div>}
		</div>
	);
}
