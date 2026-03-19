import type { Theme } from "./Theme";
import { lightTheme } from "./theme-colors";

export const defaultTheme: Theme = {
	fontSize: "1rem",
	paddingSize: "4px",
	fontFamily: "sans-serif",
	fontRatio: "1",
	clickDelay: 1000,
	enableSounds: true,
	colors: lightTheme
};
