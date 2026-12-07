import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default defineConfig({
    base: "/my-flash-card-pwa/",
    plugins: [
        react(),
        tailwindcss(),
        VitePWA({
            registerType: "prompt",
            injectRegister: false,

            pwaAssets: {
                disabled: false,
                config: true,
            },

            manifest: {
                name: "My Flash Card",
                short_name: "Flash Card",
                description: "Learn vocabulary with minimal effort!",
                start_url: "/my-flash-card-pwa/",
                scope: "/my-flash-card-pwa/",
                display: "standalone",
                background_color: "#000000",
                theme_color: "#000000",
            },

            workbox: {
                globPatterns: ["**/*.{js,css,html,svg,png,ico}"],
                cleanupOutdatedCaches: true,
                clientsClaim: true,
            },

            devOptions: {
                enabled: false,
                navigateFallback: "index.html",
                suppressWarnings: true,
                type: "module",
            },
        }),
    ],
});
