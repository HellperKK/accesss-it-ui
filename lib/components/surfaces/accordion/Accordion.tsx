import { type PropsWithChildren, useState } from "react";
import "./accordion.scss"

type Props = PropsWithChildren<{
    label: string,
    className?: string;
}>

export function Accordion({ label, children, className }: Props) {
    const [isActive, setIsActive] = useState(false);

    const icon = isActive ? ">" : "v";

    return (<div className={`accordion ${className ?? ""}`}>
        <div className="accordion-title" onClick={() => setIsActive(active => !active)}>
            {icon} {label}
        </div>
        {isActive && <div className="accordion-body">
            {children}
        </div>}
    </div>);
}