import "./separator.scss";

type Props = {
  alignment: "vertical" | "horizontal";
}

export function Separator({ alignment }: Props) {
  if (alignment === "vertical") {
    return <div className="separator vertical-separator"></div>
  }
  else {
    return <div className="separator horizontal-separator"></div>
  }
}