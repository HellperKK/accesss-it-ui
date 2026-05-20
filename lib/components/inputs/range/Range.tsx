import { css } from "@emotion/css";
import { useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";

type Props = {
	onChange: (value: number) => void;
	value: number;
	className?: string;
	min?: number;
	max?: number;
	step?: number;
};

export function Range({ onChange, value, className, min, max, step }: Props) {
	const context = useContext(settingsContext);

	const cssClass = css`
    appearance: none;
    width: 100%;
    background: transparent;

    &:focus {
        outline: none;
    }

    &::-ms-track {
        width: 100%;
        cursor: pointer;
        background: transparent;
        border-color: transparent;
        color: transparent;
    }

    &::-webkit-slider-thumb {
        -webkit-appearance: none;
        border: 1px solid #000000;
        height: 16px;
        width: 16px;
        border-radius: 3px;
        background: contrast-color(${context.colors.primary});
        cursor: pointer;
        margin-top: -5px;
    }

    &::-moz-range-thumb {
        border: 1px solid #000000;
        height: 16px;
        width: 16px;
        border-radius: 3px;
        background: contrast-color(${context.colors.primary});
        cursor: pointer;
    }

    &::-ms-thumb {
        border: 1px solid #000000;
        height: 16px;
        width: 16px;
        border-radius: 3px;
        background: contrast-color(${context.colors.primary});
        cursor: pointer;
    }

    &::-webkit-slider-runnable-track {
        width: 100%;
        height: 8.4px;
        cursor: pointer;
        background: ${context.colors.primary};
    }

    &:focus::-webkit-slider-runnable-track {
        background: ${context.colors.primary};
    }

    &::-moz-range-track {
        width: 100%;
        height: 8.4px;
        cursor: pointer;
        background: ${context.colors.primary};
    }

    &::-ms-track {
        width: 100%;
        height: 8.4px;
        cursor: pointer;
        background: transparent;
        border-color: transparent;
        border-width: 16px 0;
        color: transparent;
    }

    &::-ms-fill-lower {
        background: ${context.colors.primary};
    }

    &:focus::-ms-fill-lower {
        background: ${context.colors.primary};
    }

    &::-ms-fill-upper {
        background: ${context.colors.primary};
    }

    &:focus::-ms-fill-upper {
        background: ${context.colors.primary};
    }
		`;

	return (
		<input
			type="range"
			min={min}
			max={max}
            step={step}
			className={`${cssClass} ${className ?? ""}`}
			value={value}
			onChange={(e) => onChange(e.target.valueAsNumber)}
		/>
	);
}
