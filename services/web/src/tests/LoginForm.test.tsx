import { LoginForm } from "@app/ui/LoginForm";
import { render, cleanup } from "@solidjs/testing-library";
import { afterEach, expect, test } from "vitest";

afterEach(cleanup);
test("LoginForm should render the GitHub sign-in button", () => {
  const screen = render(() => <LoginForm />);

  // Check for the "Sign in with GitHub" button
  const githubButton = screen.getByRole("button", {
    name: "Sign in with GitHub",
  });
  expect(githubButton).not.toBeNull();
});
