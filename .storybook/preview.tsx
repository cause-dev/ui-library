import type { Preview } from "@storybook/nextjs-vite";

import "../src/tailwind.css";

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#0a0a0a" },
        { name: "gray", value: "#f8fafc" },
      ],
    },
    viewport: {
      defaultViewport: "responsive",
    },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    a11y: { test: "todo" },
  },
};

export default preview;
