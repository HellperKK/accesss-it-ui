import "./text.scss"

type Props = {
    children: string
}

export function Text({children}:Props) {
    return <p className="text">{children}</p>
}