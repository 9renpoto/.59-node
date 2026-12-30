import type { Meta, StoryObj } from "storybook-solidjs-vite";
import { LoginForm } from "./LoginForm";

const meta = {
  component: LoginForm,
} satisfies Meta<typeof LoginForm>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
