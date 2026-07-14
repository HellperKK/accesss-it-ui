import { css } from "@emotion/css";
import { type ReactElement, useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";
import { reactElementToArray } from "../../../utils/reactElementToArray";
import { separate } from "../../../utils/separate";
import { Separator } from "../../misc/separator/Separator";

type Props = { children: ReactElement | ReactElement[]; className?: string };

export function ButtonGroup({ children, className }: Props) {
	const newChildren = reactElementToArray(children);
	const context = useContext(settingsContext);

	const cssClass = css`
		display: inline-flex;
		flex-direction: row;
		align-items: center;
		justify-content: flex-start;
		width: fit-content;
		max-width: 100%;
		background-color: ${context.colors.primary};
		height: calc(34px + ${context.paddingSize} * 2);
		box-sizing: border-box;
  `;

	return (
		<div className={`${cssClass} ${className ?? ""}`}>
			{separate(newChildren, () => (
				<Separator alignment="vertical" />
			))}
		</div>
	);
}
