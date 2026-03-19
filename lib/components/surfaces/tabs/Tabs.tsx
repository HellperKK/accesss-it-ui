import { css } from "@emotion/css";
import { type ReactElement, useContext, useState } from "react";
import { settingsContext } from "../../../colors/settingsContext";
import { reactElementToArray } from "../../../utils/reactElementToArray";
import { Button } from "../../inputs/button/Button";

type Element = ReactElement<{ title: string; disabled?: boolean }>;
type Props = { children?: Element | Element[]; className: string };

export function Tabs({ children, className }: Props) {
	const saneChildren: Element[] = reactElementToArray(children);
	const props = saneChildren.map((child) => child.props);

	const [activeTab, setActiveTab] = useState(0);

	const context = useContext(settingsContext);

	const cssClass = css`
    .tabs-titles {
      display: flex;
      flex-direction: row;
      background-color: ${context.colors.surface};
      color: ${context.colors.textSurface};
      border: 1px solid ${context.colors.textSurface};
    }

    .tabs-link {
      background-color: ${context.colors.surface};
      color: ${context.colors.textSurface};
      cursor: pointer;
      padding: ${context.paddingSize};
      font-size: calc(${context.fontSize} * ${context.fontRatio});
      border: none;
    }

    .tabs-link-active {
      background-color: ${context.colors.primary};
      color: ${context.colors.textPrimary};
    }

    .tabs-content {
      background-color: ${context.colors.surface};
      color: ${context.colors.textSurface};
      padding: ${context.paddingSize};
    }
  `;

	return (
		<div className={`${cssClass} ${className ?? ""}`}>
			<div className="tabs-titles">
				{props.map((prop, index) => (
					<Button
						type="button"
						className={`tabs-link ${index === activeTab ? "tabs-link-active" : ""}`}
						key={prop.title}
						onClick={() => setActiveTab(index)}
						disabled={prop.disabled}
					>
						{prop.title}
					</Button>
				))}
			</div>
			<div className="tabs-content">{saneChildren[activeTab]}</div>
		</div>
	);
}
