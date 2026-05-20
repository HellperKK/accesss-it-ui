import { css } from "@emotion/css";
import { type PropsWithChildren, useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";

type Props = PropsWithChildren<{
	label: string;
	className?: string;
}>;

export function Accordion({ label, children, className }: Props) {
	const context = useContext(settingsContext);

	const cssClass = css`
        details {
            width: 100%;
        }

        summary {
            display: block;
            width: 100%;
            padding: ${context.paddingSize};
            background-color: ${context.colors.primary};
            color: contrast-color(${context.colors.primary});
            font-size: calc(${context.fontSize} * ${context.fontRatio});
            cursor: pointer;
            list-style: none;
        }

        summary::-webkit-details-marker {
            display: none;
        }

        summary::before {
            content: "▸";
            display: inline-block;
            width: 1em;
            margin-right: 0.5em;
        }

        details[open] summary::before {
            content: "▾";
        }

        .accordion-body {
            padding: ${context.paddingSize};
        }
    `;

	return (
		<div className={`${cssClass} ${className ?? ""}`}>
			<details>
				<summary>{label}</summary>
				<div className="accordion-body">{children}</div>
			</details>
		</div>
	);
}
