import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
	Accordion,
	Button,
	ButtonGroup,
	defaultTheme,
	GridLayout,
	settingsContext,
	TabPannel,
	Tabs,
	Text,
	TextField,
	Toggle,
} from "../lib/main";

function App() {
	const [text, setText] = useState("Hello from access-it-ui");
	const [enabled, setEnabled] = useState(true);
	const [count, setCount] = useState(0);

	return (
		<div style={{ padding: "24px", fontFamily: "system-ui, sans-serif" }}>
			<h1>access-it-ui component preview</h1>
			<GridLayout columns={2} rows={3}>
				<div>
					<Text>TextField preview</Text>
					<TextField value={text} onChange={setText} />
					<Text>{`Current value: ${text}`}</Text>
				</div>

				<div>
					<Text>Toggle preview</Text>
					<Toggle checked={enabled} onChange={setEnabled} />
					<Text>{enabled ? "Enabled" : "Disabled"}</Text>
				</div>

				<div>
					<Text>ButtonGroup preview</Text>
					<ButtonGroup>
						<Button onClick={() => setCount((value) => value + 1)}>
							Increment
						</Button>
						<Button onClick={() => setCount((value) => value - 1)}>
							Decrement
						</Button>
					</ButtonGroup>
					<Text>{`Count: ${count}`}</Text>
				</div>

				<div>
					<Text>Action preview</Text>
					<Button onClick={() => setText("Reset text to default")}>
						Reset Text
					</Button>
					<Button onClick={() => setEnabled((value) => !value)}>
						Toggle Enabled
					</Button>
				</div>

				<div>
					<Accordion label="Accordion preview">Accordion content</Accordion>
				</div>

				<div>
                    <Tabs>
                        <TabPannel title="Tab 1">Tab 1 content</TabPannel>
                        <TabPannel title="Tab 2">Tab 2 content</TabPannel>
                        <TabPannel title="Tab 3">Tab 3 content</TabPannel>
                    </Tabs>
                </div>
			</GridLayout>
		</div>
	);
}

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
