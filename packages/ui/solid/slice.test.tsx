import { setup } from "@twind/core";
import config from "../twind.config";
import { render, cleanup } from "@solidjs/testing-library";
import { afterEach, expect, test } from "vitest";
import { LoginForm } from "../src/LoginForm";
import Header from "../src/Header";

setup(config);
afterEach(cleanup);
test("LoginForm exposes the GitHub sign-in button", () => {
  const view = render(() => <LoginForm />);
  expect(
    view.getByRole("button", { name: "Sign in with GitHub" }),
  ).toBeTruthy();
});
test("Header opens its menu", async () => {
  const view = render(() => <Header active="Home" />);
  const button = view.getByRole("button", { name: "Toggle menu" });
  expect(button.getAttribute("aria-expanded")).toBe("false");
  button.click();
  await expect.poll(() => button.getAttribute("aria-expanded")).toBe("true");
});
