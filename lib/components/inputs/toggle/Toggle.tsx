import { css } from "@emotion/css";
import { useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";

type Props = {
	checked: boolean;
	onChange: (value: boolean) => void;
	className?: string;
};

export function Toggle({ checked, onChange, className }: Props) {
	const context = useContext(settingsContext);

	const cssClass = css`
    position: relative;
    display: inline-block;
    width: 35px;
    height: 20px;
    margin: 0 4px;

    input {
      opacity: 0;
      width: 0;
      height: 0;
    }

    .toggle-slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: ${context.colors.surfaceHover};
      transition: transform .4s;
      border-radius: 34px;
    }

    .toggle-slider:before {
      position: absolute;
      content: "";
      width: 16px;
      height: 16px;
      top: 2px;
      left: 2px;
      bottom: 2px;
      background-color: ${context.colors.surface};
      transition: transform .4s;
      border-radius: 50%;
    }

    input:checked+.toggle-slider {
      background-color: ${context.colors.primary};
    }

    input:checked+.toggle-slider:before {
      transform: translateX(15px);
    }
  `;
	return (
		<label className={`${cssClass} ${className}`}>
			<input
				type="checkbox"
				checked={checked}
				onChange={(e) => onChange(e.target.checked)}
			/>
			<span className="toggle-slider"></span>
		</label>
	);
}
