import { css } from "@emotion/css";
import { type KeyboardEvent, type ReactElement, useContext, useRef, useState } from "react";
import { settingsContext } from "../../../colors/settingsContext";
import { reactElementToArray } from "../../../utils/reactElementToArray";
import { Button } from "../../inputs/button/Button";

type Element = ReactElement<{ title: string; disabled?: boolean }>;
type Props = { children?: Element | Element[]; className?: string };

export function Tabs({ children, className }: Props) {
	const saneChildren: Element[] = reactElementToArray(children);
	const props = saneChildren.map((child) => child.props);
	const [activeTab, setActiveTab] = useState(0);
	const context = useContext(settingsContext);
	const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);

	const focusTab = (index: number) => {
		if (props.length === 0) {
			return;
		}

		const normalizedIndex = (index + props.length) % props.length;
		setActiveTab(normalizedIndex);
		tabsRef.current[normalizedIndex]?.focus();
	};

	const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
		switch (event.key) {
			case "ArrowRight":
				event.preventDefault();
				focusTab(index + 1);
				break;
			case "ArrowLeft":
				event.preventDefault();
				focusTab(index - 1);
				break;
			case "Home":
				event.preventDefault();
				focusTab(0);
				break;
			case "End":
				event.preventDefault();
				focusTab(props.length - 1);
				break;
		}
	};

	const cssClass = css`
    .tabs-titles {
      display: flex;
      flex-direction: row;
      background-color: ${context.colors.surface};
      color: contrast-color(${context.colors.surface});
      border: 1px solid contrast-color(${context.colors.surface});
    }

	.tabs-titles button {
      margin: 0;
    }

    .tabs-link {
      background-color: ${context.colors.surface};
      color: contrast-color(${context.colors.surface});
      cursor: pointer;
      padding: ${context.paddingSize};
      font-size: calc(${context.fontSize} * ${context.fontRatio});
      border: none;
    }

    .tabs-link-active {
      background-color: ${context.colors.primary};
      color: contrast-color(${context.colors.primary});
    }

    .tabs-content {
      background-color: ${context.colors.surface};
      color: contrast-color(${context.colors.surface});
      padding: ${context.paddingSize};
    }
  `;

	return (
		<div className={`${cssClass} ${className ?? ""}`}>
			<div className="tabs-titles" role="tablist">
				{props.map((prop, index) => (
					<Button
						type="button"
						role="tab"
						id={`tab-${index}`}
						aria-selected={index === activeTab}
						aria-controls={`tabpanel-${index}`}
						tabIndex={index === activeTab ? 0 : -1}
						className={`tabs-link ${index === activeTab ? "tabs-link-active" : ""}`}
						key={prop.title}
						onClick={() => setActiveTab(index)}
						onKeyDown={(event) => handleTabKeyDown(event, index)}
						disabled={prop.disabled}
						ref={(element) => {
							tabsRef.current[index] = element;
						}}
					>
						{prop.title}
					</Button>
				))}
			</div>
		<div className="tabs-content">
			{saneChildren.map((child, index) => (
				<div
					key={`${child.props.title}`}
					id={`tabpanel-${index}`}
					role="tabpanel"
					aria-labelledby={`tab-${index}`}
					hidden={index !== activeTab}
					aria-hidden={index !== activeTab}
				>
					{child}
				</div>
			))}
		</div>
	</div>
	);
}

