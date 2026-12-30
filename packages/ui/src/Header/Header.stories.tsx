import type { Meta, StoryObj } from "storybook-solidjs-vite";
import Header from "./";

const meta: Meta<typeof Header> = {
  component: Header,
};

export default meta;

export const Basic: StoryObj<typeof Header> = { args: { active: "" } };
