import { createRoot } from "react-dom/client";
import {
	settingsContext,
	defaultTheme,
} from "../lib/main";

import App from "./App";

const container = document.getElementById("root");
if (!container) {
	throw new Error("Root element not found");
}

const root = createRoot(container);
root.render(
	<settingsContext.Provider value={defaultTheme}>
		<App />
	</settingsContext.Provider>,
);
