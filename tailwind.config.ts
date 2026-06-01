import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        estado: {
          recibido: "#6B7280", // gris
          asignado: "#3B82F6", // azul
          gestion: "#F59E0B", // ámbar
          revision: "#8B5CF6", // morado
          aprobado: "#10B981", // verde
          rechazado: "#EF4444", // rojo
          devuelto: "#F97316", // naranja
        },
      },
    },
  },
  plugins: [],
};
export default config;
