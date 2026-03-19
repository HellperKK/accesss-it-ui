import type { ReactElement } from "react";
import "./buttonGroup.scss";
import { reactElementToArray } from "../../../utils/reactElementToArray";
import { separate } from "../../../utils/separate";
import { Separator } from "../../misc/separator/Separator";

type Props = { children: ReactElement | ReactElement[] };

export function ButtonGroup({ children }: Props) {
	const newChildren = reactElementToArray(children);

	return (
		<div className="button-group">
			{separate(newChildren, () => (
				<Separator alignment="vertical" />
			))}
		</div>
	);
}
