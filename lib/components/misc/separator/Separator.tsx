import { css } from "@emotion/css";
import { useContext } from "react";
import { settingsContext } from "../../../colors/settingsContext";

type Props = {
  alignment: "vertical" | "horizontal";
  className? :string;
}

export function Separator({ alignment, className }: Props) {
  const context = useContext(settingsContext);

  const cssClass = css`
    background-color: contrast-color(${context.colors.primary});

    &.vertical-separator {
      height: 80%;
      width: 1px;
    }

    &.horizontal-separator {
      height: 1px;
      width: 100%;
      margin: 4px 0;
    }
  `;
  if (alignment === "vertical") {
    return <hr className={`${cssClass} vertical-separator ${className ?? ""}`}></hr>
  }
  else {
    return <hr className={`${cssClass} horizontal-separator ${className ?? ""}`}></hr>
  }
}