import { css } from "@emotion/css";
import { type PropsWithChildren, useContext, useEffect, useRef } from "react";
import { settingsContext } from "../../../colors/settingsContext";
import { Button } from "../../inputs/button/Button";

type Props = PropsWithChildren<{
	title: string;
	open: boolean;
	onClose: () => void;
	className?: string;
}>;

export function Modal({ children, onClose, open, title, className }: Props) {
	const ref = useRef<HTMLDialogElement | null>(null);

	useEffect(() => {
		if (ref.current === null) {
			return;
		}

		if (open) {
			ref.current.showModal();
		} else {
			ref.current.close();
		}
	}, [open]);

	const context = useContext(settingsContext);

	const cssClass = css`
		color: contrast-color(${context.colors.surface});
		background-color: ${context.colors.surface};
		width: 75%;
		height: 50%;
		overflow-y: auto;
		border: none;

		.modal-title-bar {
			font-size: calc(${context.fontSize} * ${context.fontRatio} * 1.5);
			display: grid;
			grid-template-areas: "title quit";
			grid-template-columns: 1fr calc(30px + ${context.paddingSize} * 2);
		}

		.modal-title {
			grid-area: title;
			padding: ${context.paddingSize};
		}

		.modal-quit {
			grid-area: quit;
		}
	`;

	return (
		<dialog
			ref={ref}
			className={`${cssClass} ${className ?? ""}`}
			onClose={(e) => {
				e.preventDefault();
				onClose();
			}}
		>
			<div className="modal-title-bar">
				<div className="modal-title">{title}</div>
				<div>
					<Button className="modal-quit" onClick={onClose}>
						X
					</Button>
				</div>
			</div>
			<hr />
			{children}
		</dialog>
	);
}
