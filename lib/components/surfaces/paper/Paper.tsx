import { css } from "@emotion/css";
import { type ReactNode, useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";

type Props = {
	children: ReactNode;
	className?: string;
};

export default function Paper({ children, className }: Props) {
	const context = useContext(settingsContext);

	const cssClass = css`
    background: ${context.colors.surface};
    padding: ${context.paddingSize};
    border-radius: 18px;
    box-shadow: 0 4px 24px 0 #0001;
  `;

	return <div className={`${cssClass} ${className ?? ""}`}>{children}</div>;
}
