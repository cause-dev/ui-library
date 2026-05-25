import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { GnomeButton } from "./gnome-button";

const meta: Meta<typeof GnomeButton> = {
  title: "'Components/Button'",
  component: GnomeButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    disabled: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof GnomeButton>;

export const Primary: Story = {
  args: {
    children: "Click me",
    variant: "primary",
  },
};

export const Secondary: Story = {
  args: {
    children: "Click me",
    variant: "secondary",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-3">
      <GnomeButton variant="primary">Primary</GnomeButton>
      <GnomeButton variant="secondary">Secondary</GnomeButton>
      <GnomeButton variant="ghost">Ghost</GnomeButton>
    </div>
  ),
};
