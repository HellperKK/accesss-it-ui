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
		display: flex;
		flex-direction: row;
		align-items: center;
		background-color: ${context.colors.primary};
		height: calc(34px + ${context.paddingSize} * 2);
  `;

	return (
		<div className={`${cssClass} ${className ?? ""}`}>
			{separate(newChildren, () => (
				<Separator alignment="vertical" />
			))}
		</div>
	);
}
