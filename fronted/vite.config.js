import react from "@vitejs/plugin-react";
import process from "node:process";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
    const { VITE_API_URL } = loadEnv(mode, process.cwd(), "VITE_");

    return {
        plugins: [react()],
        server: {
            port: 5173,
            strictPort: true,
            proxy: {
                "/api": {
                    target: VITE_API_URL || "http://localhost:5001",
                    changeOrigin: true,
                },
            },
        },
        build: {
            rolldownOptions: {
                output: {
                    codeSplitting: {
                        groups: [
                            {
                                name: "three-vendor",
                                test: /node_modules[\\/]three[\\/]/,
                                priority: 20,
                            },
                            {
                                name: "fiber-vendor",
                                test: /node_modules[\\/]@react-three[\\/]fiber[\\/]/,
                                priority: 10,
                            },
                        ],
                    },
                },
            },
        },
    };
});
