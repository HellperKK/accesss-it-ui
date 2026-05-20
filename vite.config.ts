import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";
import { libInjectCss } from 'vite-plugin-lib-inject-css'

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), libInjectCss(), dts({ tsconfigPath: "tsconfig.lib.json", include: ["lib"] })],
	build: {
		rollupOptions: {
			external: ["react", "react/jsx-runtime"],
		},
		copyPublicDir: false,
		lib: {
			entry: resolve(__dirname, "lib/main.ts"),
			formats: ["es"],
		},
	},
});
